import type { FC, ReactNode } from "react";
import { cn } from "~/utils/cn";
import ComboboxInput from "~/components/form-controls/combobox/combobox-input";
import { Command } from "cmdk";
import Popover from "~/components/popover";

interface Props {
    children: ReactNode;
    onSearch?: (query: string) => void;
    className?: string;
}

export const ComboboxLists: FC<Props> = ({ children, onSearch, className }) => {
    return (
        <Popover.Content className={cn("overflow-hidden p-0", className)}>
            <Command loop>
                <ComboboxInput onSearch={onSearch} />
                <div className={"max-h-72 overflow-y-auto p-2 pr-4"}>
                    <Command.List className={""}>{children}</Command.List>
                </div>
            </Command>
        </Popover.Content>
    );
};
