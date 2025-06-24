import {
    type ComponentProps,
    type ComponentPropsWithoutRef,
    useCallback,
    useEffect,
} from "react";
import { FormProvider, useForm } from "react-hook-form";
import { cn } from "~/utils/cn";
import { type ColumnDef } from "@tanstack/react-table";
import { createContext } from "~/utils/create-context";
import { TableBody } from "~/components/table-v2/table-body";
import { TableCell } from "~/components/table-v2/table-cell";
import { TableDataLoading } from "~/components/table-v2/table-loading";
import { TableFooter } from "~/components/table-v2/table-footer";
import { TableHead } from "~/components/table-v2/table-head";
import { TableHeader } from "~/components/table-v2/table-header";
import { TableRow } from "~/components/table-v2/table-row";

/**
 * ColumnConfig type - Configuration for table columns
 */
export type ColumnConfig<TData> = Omit<ColumnDef<TData>, "cell"> & {
    accessorKey: keyof TData;
};

/**
 * TableRowIdentity type - Interface for row objects requiring an ID
 */
export type TableRowIdentity = {
    id: string | number;
};

interface TableProps<TData> extends ComponentPropsWithoutRef<"table"> {
    data: TData[];
    onRowSelect?: (rows: TData[]) => void;
    clear?: boolean;
    wrapperClass?: string;
    disableRowSelection?: boolean;
}

const [TableProviderBase, useContext] = createContext<{
    data: unknown[];
    isRowSelected: (rowId: string) => boolean;
    disableRowSelection?: boolean;
}>("Table");

/**
 * Hook to access table context
 * Provides access to the table data and selection state
 */
export const useTableContext = <TData extends TableRowIdentity>() =>
    useContext("Table") as {
        data: TData[];
        isRowSelected: (rowId: string) => boolean;
        disableRowSelection?: boolean;
    };

/**
 * Creates a customizable table component with all necessary subcomponents
 * @returns A Table component with attached subcomponents (Head, Header, Body, Cell, Footer, Row, Loading)
 */
export const createTable = <TData extends TableRowIdentity>() => {
    const Table = ({
        className,
        data,
        onRowSelect,
        clear,
        wrapperClass,
        disableRowSelection,
        ...props
    }: TableProps<TData>) => {
        const form = useForm<{ rows: TData[] }>({
            defaultValues: {
                rows: [],
            },
        });

        const rows = form.watch("rows", []);

        useEffect(() => {
            if (rows.length) {
                onRowSelect?.(rows);
            } else {
                onRowSelect?.([]);
            }
            console.log("rows change", rows);
        }, [rows]);

        // Function to check if a row is selected by its ID
        const isRowSelected = useCallback(
            (rowId: string) => {
                return rows.some((row) => row.id === rowId);
            },
            [rows]
        );

        useEffect(() => {
            if (clear == true) {
                form.reset();
            }
        }, [clear]);

        return (
            <FormProvider {...form}>
                <TableProviderBase
                    data={data}
                    isRowSelected={isRowSelected}
                    disableRowSelection={disableRowSelection}
                >
                    <div
                        className={cn(
                            "relative w-full overflow-auto",
                            wrapperClass
                        )}
                    >
                        <table
                            className={cn(
                                "w-full caption-bottom text-sm",
                                className
                            )}
                            {...props}
                        />
                    </div>
                </TableProviderBase>
            </FormProvider>
        );
    };

    const GenericTableBody = (
        props: ComponentProps<typeof TableBody<TData>>
    ) => <TableBody<TData> {...props} />;

    Table.Head = TableHead;
    Table.Header = TableHeader;
    Table.Body = GenericTableBody;
    Table.Cell = TableCell;
    Table.Footer = TableFooter;
    Table.Row = TableRow;
    Table.Loading = TableDataLoading;

    return Table;
};
