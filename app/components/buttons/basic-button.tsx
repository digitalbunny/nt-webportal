import { cva } from "class-variance-authority";
import { type ReactNode } from "react";
import { RingSpinnerIcon } from "~/components/icons";
import { twMerge } from "tailwind-merge";

export type BasicButtonProps = React.ComponentProps<"button"> & {
    loading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    children: ReactNode;
    intent: "primary" | "secondary" | "ghost" | "danger";
};

const BasicButton = ({
    children,
    disabled,
    intent,
    loading,
    leftIcon,
    rightIcon,
    className,
    ...props
}: BasicButtonProps) => {
    const buttonClass = () => {
        const defaultClass = `relative inline-flex justify-center items-center cursor-pointer
        rounded-3xl transition-all duration-300 ease-linear border border-gray-200 px-4 py-2.5 text-xs font-medium`;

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
        <button
            className={twMerge(buttonClass(), className)}
            disabled={loading || disabled}
            {...props}
        >
            {loading && (
                <div className="absolute inset-0 z-10 flex items-center justify-center">
                    <RingSpinnerIcon className="h-5 w-5 animate-spin" />
                </div>
            )}

            <div
                className={twMerge(
                    loading && "invisible",
                    leftIcon && "mr-2.5"
                )}
            >
                {leftIcon}
            </div>

            <span className={twMerge(loading && "invisible")}>{children}</span>

            <div
                className={twMerge(
                    loading && "invisible",
                    rightIcon && "ml-2.5"
                )}
            >
                {rightIcon}
            </div>
        </button>
    );
};

export default BasicButton;
