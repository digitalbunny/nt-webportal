import { cn } from "~/utils";
import type { ReactNode } from "react";
import { RingSpinnerIcon } from "~/components/icons";

export type IconButtonProps = React.ComponentProps<"button"> & {
    icon: ReactNode;
    loading?: boolean;
    tooltip?: string;
    className?: string;
};

const IconButton = (props: IconButtonProps) => {
    return (
        <button
            {...props}
            type="button"
            className={cn(
                "text-primary relative flex cursor-pointer items-center bg-transparent text-xs xl:text-sm",
                "rounded-lg border border-gray-100 p-1.5 hover:opacity-50 focus:outline-none",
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
