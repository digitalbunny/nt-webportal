import { cn } from "~/utils/cn";
import type { ReactNode } from "react";

export type MessageBoxHeaderProps = {
    title: string;
    className?: string;
    titleClassName?: string;
    leading?: ReactNode;
    childrenClassName?: string;
    children?: ReactNode;
};

const MessageBoxHeader = ({
    children,
    childrenClassName,
    className,
    leading,
    title,
    titleClassName,
}: MessageBoxHeaderProps) => {
    return (
        <div
            className={cn(
                "flex items-center gap-4 border-b border-gray-200 pb-3",
                className
            )}
        >
            <div className="flex grow items-center gap-3 text-gray-600">
                {leading}
                <h4 className={cn("w-fit text-sm font-medium", titleClassName)}>
                    {title}
                </h4>
            </div>

            <div className={cn("min-w-3 text-xs", childrenClassName)}>
                {children}
            </div>
        </div>
    );
};

export default MessageBoxHeader;
