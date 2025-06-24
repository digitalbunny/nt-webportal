import { DropdownMenu } from "~/components/dropdown-menus/dropdown-menu";
import { type FC } from "react";
import type { IDropdownMenu } from "~/components/dropdown-menus/common";
import { twMerge } from "tailwind-merge";

const ActionItem: FC<{ item: IDropdownMenu }> = ({ item }) => {
    return (
        <DropdownMenu.Item
            onClick={item.onClick}
            className={twMerge(
                "flex items-center gap-2",
                item.divider && "border-t border-t-black/5",
                item.danger && "text-red-800"
            )}
        >
            {item.icon}
            {item.name}
        </DropdownMenu.Item>
    );
};
export default ActionItem;
