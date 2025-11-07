import { type Control, useController } from "react-hook-form";
import {
    ErrorMessage,
    FieldContainer,
} from "~/components/form-controls/common";
import {
    forwardRef,
    type HTMLAttributes,
    type ReactNode,
    useMemo,
} from "react";
import { cn } from "~/utils/cn";

interface Props extends HTMLAttributes<HTMLInputElement> {
    label?: ReactNode;
    name: string;
    checked?: boolean;
    wrapperClassName?: string;
    control?: Control;
}

const Checkbox = forwardRef<HTMLInputElement, Props>(
    ({ name, label, control, wrapperClassName }) => {
        const id = useMemo(() => {
            return Math.random().toString(36).slice(2);
        }, []);

        const { field, fieldState } = useController({ control, name });

        return (
            <FieldContainer>
                <div
                    className={cn("flex items-center gap-2", wrapperClassName)}
                >
                    <input
                        type={"checkbox"}
                        className={cn(
                            "active:hover:bg-secondasry-500 rounded-md"
                        )}
                        {...field}
                    />
                    <label className={"cursor-pointer text-sm"} htmlFor={id}>
                        {label}
                    </label>
                </div>
                {fieldState.error && (
                    <ErrorMessage message={fieldState.error.message} />
                )}
            </FieldContainer>
        );
    }
);

Checkbox.displayName = "Checkbox";
export default Checkbox;
