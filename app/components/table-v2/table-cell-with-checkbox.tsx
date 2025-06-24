import { cn } from "~/utils/cn";
import type { ComponentPropsWithoutRef } from "react";
import { TableCell } from "~/components/table-v2/table-cell";
import type { TableRowIdentity } from "~/components/table-v2/table";
import { useHandleSelectItem } from "r3-utils/hooks";
import { useTableContext } from "~/components/table-v2/table";

interface TableCellWithCheckbox<TData extends TableRowIdentity>
    extends ComponentPropsWithoutRef<"td"> {
    item: TData;
    label?: string;
}

/**
 * TableCellWithCheckbox component - Renders a table cell with a checkbox
 * Used for selectable rows in tables
 */
export const TableCellWithCheckbox = <TData extends TableRowIdentity>({
    children,
    className,
    item,
}: TableCellWithCheckbox<TData>) => {
    const { disableRowSelection } = useTableContext<TData>();
    const { toggleItemSelection, checkboxRef } = useHandleSelectItem(
        item,
        "rows"
    );

    // If row selection is disabled, don't render the checkbox
    if (disableRowSelection) {
        return children ? <TableCell>{children}</TableCell> : null;
    }

    return (
        <TableCell className={cn("flex items-start", className)}>
            <input
                type="checkbox"
                className={"mt-1 mr-1"}
                onChange={toggleItemSelection}
                // label={label}
                ref={checkboxRef}
            />
            {children}
        </TableCell>
    );
};
