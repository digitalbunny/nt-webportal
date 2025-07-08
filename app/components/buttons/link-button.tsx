import { cva } from "class-variance-authority";
import { Link } from "react-router";
import { type ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export type LinkButtonProps = React.ComponentProps<"a"> & {
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    children: ReactNode;
    intent: "primary" | "secondary" | "ghost" | "danger";
};

const LinkButton = ({
    children,
    intent,
    leftIcon,
    rightIcon,
    className,
    href,
    ...props
}: LinkButtonProps) => {
    const linkClass = () => {
        const defaultClass = `relative inline-flex justify-center items-center
        rounded-3xl transition-all duration-300 ease-linear border border-gray-200 px-4 py-2.5
        gap-2 text-xs font-medium`;

        const config = {
            variants: {
                intent: {
                    danger: "text-white bg-red-800 hover:bg-red-900 hover:border-red-800",
                    ghost: "text-gray-600 bg-white hover:bg-gray-50",
                    primary:
                        "text-white bg-primary-950 hover:bg-primary-900 border-primary-950",

                    secondary:
                        "text-black bg-secondary-500 hover:bg-secondary-600 border-none",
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
        <Link
            to={href ?? ""}
            className={twMerge(linkClass(), className)}
            {...props}
        >
            <div className={twMerge(leftIcon != undefined && "z-[5]")}>
                {leftIcon}
            </div>

            <span className="relative z-[5]">{children}</span>

            <div className={twMerge(rightIcon != undefined && "z-[5]")}>
                {rightIcon}
            </div>
        </Link>
    );
};

export default LinkButton;
