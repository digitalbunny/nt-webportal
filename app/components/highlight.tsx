import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export type HighlightProps = {
    className?: string;
    children: ReactNode;
};

const Highlight = ({ children, className }: HighlightProps) => {
    return (
        <div
            className={twMerge(
                "inline-flex items-center gap-3 rounded-lg px-3 py-1.5 text-xs font-normal",
                "border border-neutral-200 bg-gray-100",
                className
            )}
        >
            {children}
        </div>
    );
};

export default Highlight;
