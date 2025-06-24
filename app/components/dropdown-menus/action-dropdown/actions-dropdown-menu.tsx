import { DotsVerticalIcon } from "~/components/icons";
import { DropdownMenu } from "~/components/dropdown-menus/dropdown-menu";
import type { DropDownMenuProps } from "~/components/dropdown-menus/common";
import { type FC } from "react";

import ActionItem from "app/components/dropdown-menus/action-dropdown/action-dropdown-item";
import BasicButton from "~/components/buttons/basic-button";

const ActionDropdownMenu: FC<DropDownMenuProps> = ({ trigger, menuItems }) => {
    return (
        <DropdownMenu>
            <DropdownMenu.Trigger className={"focus:outline-none"}>
                {trigger ?? (
                    <BasicButton
                        intent="ghost"
                        className="rounded-md border-gray-100 px-1 py-1.5 text-gray-600"
                    >
                        <DotsVerticalIcon className="size-4" />
                    </BasicButton>
                )}
            </DropdownMenu.Trigger>

            <DropdownMenu.Content>
                {menuItems.map((action, index) => (
                    <ActionItem key={index} item={action} />
                ))}
            </DropdownMenu.Content>
        </DropdownMenu>
    );
};
export default ActionDropdownMenu;
