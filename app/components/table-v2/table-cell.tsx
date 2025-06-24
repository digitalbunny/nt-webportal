import { forwardRef, type TdHTMLAttributes } from "react";
import { cn } from "~/utils/cn";

/**
 * TableCell component - Renders a table cell (<td>)
 * Used for displaying data in table rows
 */
export const TableCell = forwardRef<
    HTMLTableCellElement,
    TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
    <td
        ref={ref}
        className={cn(
            "px-6 py-2 align-middle text-sm text-gray-700",
            className
        )}
        {...props}
    />
));

TableCell.displayName = "TableCell";
