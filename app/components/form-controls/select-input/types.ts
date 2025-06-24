import type { ComponentPropsWithoutRef } from "react";
import type { Control } from "react-hook-form";
import type { IconType } from "~/types";
import { Select as SelectPrimitive } from "radix-ui";

export type SelectOption = {
    value: string | number;
    label: string;
    icon?: IconType;
    selected?: boolean;
};

export interface SelectFieldProps
    extends ComponentPropsWithoutRef<typeof SelectPrimitive.Root> {
    hasError?: boolean;
    placeholder?: string;
    options: Array<SelectOption>;
    loading?: boolean;
    defaultValue?: string;
}

export interface SelectInputProps extends SelectFieldProps {
    errorMessage?: string;
    label?: string;
    optional?: boolean;
    containerClassName?: string;
    labelClassName?: string;
    inputClassNames?: string;
    className?: string;
    id?: string;
    control?: Control;
}
