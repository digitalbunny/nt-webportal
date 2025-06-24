import { cva } from "class-variance-authority";
import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export type BadgeIntent =
    | "primary"
    | "info"
    | "success"
    | "warning"
    | "danger"
    | "ghost";

export type BadgeProps = React.ComponentProps<"div"> & {
    intent: BadgeIntent;
    children: ReactNode;
};

const Badge = ({ children, className, intent, ...extra }: BadgeProps) => {
    const badgeClass = () => {
        const defaultClass = `inline-flex items-center gap-3 text-xs font-medium
        px-3 py-1.5 rounded-xl border`;

        const config = {
            variants: {
                intent: {
                    primary:
                        "bg-secondary-950/10 text-secondary-950 border-transparent",

                    info: "bg-blue-100/50 text-blue-700 border-blue-200",

                    warning: "bg-amber-100/50 text-amber-700 border-amber-200",

                    success: "bg-green-100/50 text-green-700 border-green-200",

                    danger: "bg-red-100/50 text-red-700 border-red-200",

                    ghost: "bg-transparent text-gray-600 border-gray-200",
                },
            },
        };

        return cva(
            defaultClass,
            config
        )({
            intent: intent,
        });
    };

    return (
        <div className={twMerge(badgeClass(), className)} {...extra}>
            <span className="size-1.5 rounded-full bg-current"></span>
            <span>{children}</span>
        </div>
    );
};

export default Badge;
