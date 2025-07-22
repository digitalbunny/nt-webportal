import {
    ErrorIcon,
    ErrorMessage,
    FieldContainer,
    inputClassNames,
} from "~/components/form-controls/common";
import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "~/utils/cn";
import Label from "~/components/form-controls/label";

interface TextareaFieldProps
    extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    hasError?: boolean;
}

export interface TextareaProps
    extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    errorMessage?: string;
    hasError?: boolean;
    label?: string;
    optional?: boolean;
    supportiveText?: string;
    labelClassName?: string;
    wrapperClassName?: string;
}

export const TextareaField = forwardRef<
    HTMLTextAreaElement,
    TextareaFieldProps
>(({ className, hasError, rows = 4, ...rest }, ref) => {
    return (
        <textarea
            ref={ref}
            rows={rows}
            autoComplete={"off"}
            {...rest}
            className={cn(
                inputClassNames,
                "max-h-96 resize-none overflow-y-auto rounded-xl",
                {
                    "border-rose-500 focus:border-rose-500 focus:ring-rose-500/30":
                        hasError,
                },
                className
            )}
        ></textarea>
    );
});

TextareaField.displayName = "InputField";

const TextareaInput = forwardRef<HTMLTextAreaElement, TextareaProps>(
    (
        {
            label,
            hasError,
            optional,
            errorMessage,
            supportiveText,
            labelClassName,
            wrapperClassName,
            ...rest
        },
        ref
    ) => {
        return (
            <FieldContainer className={wrapperClassName}>
                {label && (
                    <Label
                        htmlFor={rest.id}
                        label={label}
                        optional={optional}
                        className={labelClassName}
                    />
                )}
                <div className={cn("relative", { "pb-1": supportiveText })}>
                    <TextareaField ref={ref} hasError={hasError} {...rest} />
                    {hasError && <ErrorIcon />}
                </div>
                {supportiveText && (
                    <p className="text-xs/none leading-tight text-gray-800">
                        {supportiveText}
                    </p>
                )}
                {hasError && <ErrorMessage message={errorMessage} />}
            </FieldContainer>
        );
    }
);

TextareaInput.displayName = "Textarea";

export default TextareaInput;
