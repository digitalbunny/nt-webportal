import type { FC, ReactNode } from "react";
import { cn } from "~/utils/cn";

const SlideOverFooter: FC<{
    children: ReactNode;
    className?: string;
}> = ({ children, className }) => {
    return (
        <footer className={cn("bg-white p-6 pt-5", className)}>
            {children}
        </footer>
    );
};

export default SlideOverFooter;
