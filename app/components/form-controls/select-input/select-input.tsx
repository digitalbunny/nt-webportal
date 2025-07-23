import {
    ErrorMessage,
    FieldContainer,
} from "~/components/form-controls/common";
import { forwardRef, useEffect, useState } from "react";
import { cn } from "~/utils/cn";
import Label from "~/components/form-controls/label";
import SelectContent from "~/components/form-controls/select-input/select-content";
import type { SelectInputProps } from "~/components/form-controls/select-input/types";
import SelectListItem from "~/components/form-controls/select-input/select-list-item";
import { Select as SelectPrimitive } from "radix-ui";
import SelectTrigger from "~/components/form-controls/select-input/select-trigger";
import { useController } from "react-hook-form";

export const SelectInput = forwardRef<HTMLButtonElement, SelectInputProps>(
    (
        {
            className,
            hasError,
            options = [],
            placeholder,
            loading = false,
            defaultValue,
            label,
            optional,
            containerClassName,
            labelClassName,
            id,
            name = "",
            control,
            ...props
        },
        ref
    ) => {
        const { field, fieldState } = useController({ control, name });
        const [value, setValue] = useState<string>(defaultValue || "");

        useEffect(() => {
            if (defaultValue) {
                setValue(defaultValue);
            }
        }, [defaultValue]);

        useEffect(() => {
            field.onChange(value);
        }, [value]);

        return (
            <FieldContainer className={containerClassName}>
                {label && (
                    <div className="flex items-center justify-between">
                        <Label
                            htmlFor={id}
                            className={cn(labelClassName)}
                            label={label ?? " "}
                            optional={optional ?? false}
                        ></Label>
                    </div>
                )}

                <SelectPrimitive.Root
                    value={value}
                    onValueChange={setValue}
                    {...props}
                >
                    <SelectTrigger
                        ref={ref}
                        className={className}
                        hasError={hasError}
                        loading={loading}
                    >
                        <SelectPrimitive.Value
                            placeholder={placeholder || "Select an option"}
                        />
                    </SelectTrigger>
                    <SelectContent className={"h-56 overflow-y-scroll"}>
                        {options.map((option) => (
                            <SelectListItem
                                key={option.value.toString()}
                                value={option.value.toString()}
                                icon={option.icon}
                            >
                                {option.label}
                            </SelectListItem>
                        ))}
                    </SelectContent>
                </SelectPrimitive.Root>
                {fieldState.error && (
                    <ErrorMessage message={fieldState.error.message} />
                )}
            </FieldContainer>
        );
    }
);

SelectInput.displayName = "SelectField";

export default SelectInput;
