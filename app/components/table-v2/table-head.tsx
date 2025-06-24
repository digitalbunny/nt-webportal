import { forwardRef, type ThHTMLAttributes } from "react";
import { cn } from "~/utils/cn";

/**
 * TableHead component - Renders a table header cell (<th>)
 * Used for column headers in tables
 */
export const TableHead = forwardRef<
    HTMLTableCellElement,
    ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
    <th
        ref={ref}
        className={cn(
            "text-secondary-800/50 px-6 text-left text-sm font-medium [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
            className
        )}
        {...props}
    />
));

TableHead.displayName = "TableHead";
