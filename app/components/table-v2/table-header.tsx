import { type ComponentProps, forwardRef } from "react";
import { useHandleSelectAllItems, useSearchParamsState } from "r3-utils/hooks";
import { ChevronUpDownIcon } from "~/components/icons";
import { cn } from "~/utils/cn";
import { TableHead } from "~/components/table-v2/table-head";
import { TableRow } from "~/components/table-v2/table-row";
import { useTableContext } from "~/components/table-v2/table";

/**
 * ColumnHeader type - Configuration for table column headers
 */
export type ColumnHeader = {
    id: string;
    label: string;
    canSort?: boolean;
};

interface TableHeaderProps extends Omit<ComponentProps<"thead">, "children"> {
    headers: ColumnHeader[];
}

/**
 * TableHeader component - Renders the table header section (<thead>)
 * Provides column headers with optional sorting functionality
 */
export const TableHeader = forwardRef<
    HTMLTableSectionElement,
    TableHeaderProps
>(({ className, headers, ...props }, ref) => {
    const { data, disableRowSelection } = useTableContext();
    const { handleChange, checkboxRef } = useHandleSelectAllItems(data, "rows");
    const [searchParams, setSearchParams] = useSearchParamsState<{
        sort?: string;
        order?: "asc" | "desc";
    }>();

    const handleSort = (columnId: string) => {
        const isCurrentlySorted = searchParams.sort === columnId;
        const newOrder =
            isCurrentlySorted && searchParams.order === "asc" ? "desc" : "asc";

        setSearchParams({
            order: newOrder,
            sort: columnId,
        });
    };

    return (
        <thead
            ref={ref}
            className={cn(
                "border-b bg-[#E8EBE6] capitalize [&_th]:py-3.5 [&_th]:font-medium [&_th]:text-[#72796F]",
                className
            )}
            {...props}
        >
            <TableRow rowId="table-header">
                {headers.map(({ id, label, canSort = false }, index) => {
                    const isSorted = searchParams.sort === id;
                    const sortOrder = searchParams.order || "asc";

                    return (
                        <TableHead key={id} className={""}>
                            <div className="flex items-center gap-5">
                                {index === 0 ? (
                                    disableRowSelection ? (
                                        <p className="text-xs">{label}</p>
                                    ) : (
                                        <input
                                            type="checkbox"
                                            className={"mr-1"}
                                            onChange={handleChange}
                                            ref={checkboxRef}
                                        />
                                    )
                                ) : (
                                    <p className="text-xs">{label}</p>
                                )}

                                {canSort && (
                                    <button
                                        className={cn(
                                            "text-primary-shades-600",
                                            isSorted && "text-primary"
                                        )}
                                        onClick={() => handleSort(id)}
                                    >
                                        <ChevronUpDownIcon
                                            className={cn(
                                                "size-3.2",
                                                isSorted &&
                                                    sortOrder === "asc" &&
                                                    "rotate-180"
                                            )}
                                        />
                                    </button>
                                )}
                            </div>
                        </TableHead>
                    );
                })}
            </TableRow>
        </thead>
    );
});

TableHeader.displayName = "TableHeader";
