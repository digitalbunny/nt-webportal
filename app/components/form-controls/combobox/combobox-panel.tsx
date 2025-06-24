import type { FC, ReactNode } from "react";
import { cn } from "~/utils/cn";
import { Command } from "cmdk";
import Popover from "~/components/popover";

interface Props {
    children: ReactNode;
    className?: string;
}

export const ComboboxPanel: FC<Props> = ({ children, className }) => {
    return (
        <Popover.Content className={cn("overflow-hidden p-0", className)}>
            <Command loop>{children}</Command>
        </Popover.Content>
    );
};
