import { cn } from "~/utils/cn";
import type { ReactNode } from "react";

export type CardProps = {
    className?: string;
    children: ReactNode;
};

const Card = ({ children, className }: CardProps) => {
    return (
        <div
            className={cn("rounded-xl border border-gray-200 py-4", className)}
        >
            {children}
        </div>
    );
};

export default Card;
