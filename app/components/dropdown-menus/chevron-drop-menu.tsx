import { ActionItem } from "~/components/dropdown-menus/index";
import { ChevronRightIcon } from "~/components/icons";
import { DropdownMenu } from "~/components/dropdown-menus/dropdown-menu";
import type { DropDownMenuProps } from "~/components/dropdown-menus/common";
import { type FC } from "react";
import { twMerge } from "tailwind-merge";

import BasicButton from "~/components/buttons/basic-button";

interface ChevronDropMenuProps extends DropDownMenuProps {
    label: string;
}

const ChevronDropMenu: FC<ChevronDropMenuProps> = ({
    className,
    label,
    menuItems,
}) => {
    return (
        <DropdownMenu>
            <DropdownMenu.Trigger
                className={twMerge("focus:outline-none", className)}
            >
                <BasicButton
                    intent="ghost"
                    className={"center gap-2 px-4 py-1"}
                >
                    <p className={"font-semibold"}>{label}</p>
                    <ChevronRightIcon
                        className={"size-4 rotate-45 text-gray-500"}
                    />
                </BasicButton>
            </DropdownMenu.Trigger>

            <DropdownMenu.Content>
                {menuItems.map((action, index) => (
                    <ActionItem key={index} item={action} />
                ))}
            </DropdownMenu.Content>
        </DropdownMenu>
    );
};
export default ChevronDropMenu;
