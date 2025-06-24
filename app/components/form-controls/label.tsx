import type { ComponentPropsWithRef, FC } from "react";
import { cn } from "~/utils/cn";

interface LabelProps extends ComponentPropsWithRef<"label"> {
    label: string;
    optional?: boolean;
}

const Label: FC<LabelProps> = ({ htmlFor, label, className, optional }) => (
    <label
        htmlFor={htmlFor}
        className={cn(
            "items-between text-sm leading-6 text-gray-700",
            className
        )}
    >
        <span>{label}</span>
        {optional && (
            <small className="font-light tracking-wide text-gray-400">
                ( Optional )
            </small>
        )}
    </label>
);

export default Label;
