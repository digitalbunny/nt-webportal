import type { ReactNode } from "react";
import { RingSpinnerIcon } from "~/components/icons";
import { twMerge } from "tailwind-merge";

export type IconButtonProps = React.ComponentProps<"button"> & {
    icon: ReactNode;
    loading?: boolean;
    tooltip?: string;
};

const IconButton = (props: IconButtonProps) => {
    return (
        <button
            type="button"
            className={twMerge(
                "text-primary relative flex items-center bg-transparent text-xs xl:text-sm",
                "rounded-lg border border-gray-100 p-1.5 hover:bg-gray-100 focus:outline-none",
                props.className
            )}
            disabled={props.disabled}
            onClick={props.onClick}
        >
            {props.loading ? (
                <RingSpinnerIcon className="mx-auto size-4 animate-spin" />
            ) : (
                props.icon
            )}
        </button>
    );
};

export default IconButton;
