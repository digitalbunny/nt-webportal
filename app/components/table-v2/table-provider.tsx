import type { ColumnDef } from "@tanstack/react-table";
import { createContext } from "~/utils/create-context";
import type { ExampleTableDataType } from "~/routes/examples/example-table/example-data";

type TableConfig = {
    enableSorting?: boolean;
};

export type TableContext = {
    column: ColumnDef<ExampleTableDataType>[];
    config: TableConfig;
    data: ExampleTableDataType[];
};

const [TableProvider, useTableContext] = createContext<TableContext>("Table");

export { TableProvider, useTableContext };
