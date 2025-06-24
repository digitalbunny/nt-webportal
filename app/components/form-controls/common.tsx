import type { FC, HTMLAttributes } from "react";
import { cn } from "~/utils/cn";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";
import { twMerge } from "tailwind-merge";

export const FieldContainer: FC<HTMLAttributes<HTMLDivElement>> = ({
    children,
    className,
}) => <div className={cn("w-full space-y-1.5", className)}>{children}</div>;

export const ErrorMessage: FC<{ message?: string }> = ({ message }) => (
    <p className="text-xs text-red-500">{message}</p>
);

export const ErrorIcon = () => {
    return (
        <ExclamationCircleIcon
            className={
                "pointer-events-none absolute top-0 right-2 bottom-0 my-auto h-5 w-5 text-red-500"
            }
        />
    );
};

export type InputType =
    | "currency"
    | "date"
    | "time"
    | "with-prefix"
    | "text"
    | "email"
    | "password"
    | "phone"
    | "number";

export const inputClassNames = twMerge(
    "border border-gray-300 focus:border-secondary-600 active:border-secondary-600",
    "text-sm text-gray-800 placeholder:text-sm placeholder:font-light placeholder:text-gray-400",
    "ring ring-transparent focus:outline-none focus:ring-secondary-500",
    "py-2 pl-5 pr-4 w-full shadow-none rounded-3xl overflow-hidden apperance-none"
);
