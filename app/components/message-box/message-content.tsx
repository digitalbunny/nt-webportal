import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type MessageBoxContentProps = {
    className?: string;
    children?: ReactNode;
};

const MessageBoxContent = ({ className, children }: MessageBoxContentProps) => {
    return <div className={twMerge("py-2 text-sm", className)}>{children}</div>;
};
export default MessageBoxContent;
