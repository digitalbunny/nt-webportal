import type { FC, ReactNode } from "react";
import { cn } from "~/utils/cn";

interface SliderOverHeaderProps {
    children: ReactNode;
    className?: string;
}

const SliderOverHeader: FC<SliderOverHeaderProps> = ({
    children,
    className,
}) => {
    return (
        <header
            className={cn(
                "items-between rounded-t-lg px-6 pt-6 pb-3",
                className
            )}
        >
            {children}
        </header>
    );
};

export default SliderOverHeader;
