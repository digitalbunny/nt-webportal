import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "~/utils/cn";
import { inputClassNames } from "~/components/form-controls/common";

export interface TextInputBasicProps
    extends InputHTMLAttributes<HTMLInputElement> {
    hasError?: boolean;
}

export const TextInputBasic = forwardRef<HTMLInputElement, TextInputBasicProps>(
    ({ hasError, className, ...rest }, ref) => {
        return (
            <input
                ref={ref}
                {...rest}
                className={cn(inputClassNames, className, {
                    "border-rose-500 focus:border-rose-500 focus:ring-rose-500/30":
                        hasError,
                })}
            />
        );
    }
);

TextInputBasic.displayName = "TextInputBasic";
