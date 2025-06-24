import type { FC, ReactNode } from "react";
import { cn } from "~/utils/cn";
import { Command } from "cmdk";

interface ComboboxListProps {
    children: ReactNode;
    className?: string;
}

const ComboboxList: FC<ComboboxListProps> = ({ children, className }) => {
    return (
        <Command.List
            className={cn(
                "max-h-80 w-full grow space-y-2 overflow-y-auto px-1.5 py-2",
                className
            )}
        >
            {children}
        </Command.List>
    );
};
export default ComboboxList;
