import { cn } from "~/utils";
import { type ReactNode } from "react";

export type DataListItemProps = {
    label: string;
    value?: ReactNode;
    valueClassName?: string;
    labelClassName?: string;
    itemClassName?: string;
};

export type DataListPropsProps = {
    items: DataListItemProps[];
    className?: string;
    labelClassName?: string;
    valueClassName?: string;
    itemClassName?: string;
    horizontal?: boolean;
    horizontalLabelWidth?: string;
};

const DataList = ({
    items,
    className,
    labelClassName: defaultLabelClassName,
    valueClassName: defaultValueClassName,
    itemClassName: defaultItemClassName,
    horizontal = false,
    horizontalLabelWidth = "160px",
}: DataListPropsProps) => {
    if (!items || items.length === 0) {
        return null;
    }

    return (
        <div className={cn("space-y-2", className)}>
            {items.map((item, index) => {
                const itemLabelClassName =
                    item.labelClassName || defaultLabelClassName;
                const itemValueClassName =
                    item.valueClassName || defaultValueClassName;
                const listItemClassName =
                    item.itemClassName || defaultItemClassName;

                return (
                    <div
                        key={index}
                        className={cn(
                            "flex text-sm",
                            horizontal
                                ? "flex-row items-start justify-between gap-4"
                                : "flex-col gap-2",
                            listItemClassName
                        )}
                    >
                        <span
                            className={cn(
                                "text-gray-500 dark:text-gray-300",
                                horizontal
                                    ? `min-w-[${horizontalLabelWidth}] text-left`
                                    : "block",
                                itemLabelClassName
                            )}
                        >
                            {item.label}
                        </span>
                        <div
                            className={cn(
                                "font-semibold break-words text-gray-800 dark:text-white",
                                itemValueClassName
                            )}
                        >
                            {item.value !== undefined ? item.value : "-"}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default DataList;
