import type { ReactNode } from "react";

export interface IDropdownMenu {
    icon?: ReactNode;
    divider?: boolean;
    danger?: boolean;
    id?: number;
    name: string;
    onClick: () => void;
}

export interface DropDownMenuProps {
    menuItems: IDropdownMenu[];
    trigger?: ReactNode;
    className?: string;
}
