import {
    type ComponentType,
    forwardRef,
    type InputHTMLAttributes,
} from "react";
import CurrencyInput from "~/components/form-controls/input-fields/currency-input";
import { CustomPhoneInput } from "./phone-input";
// import { DateInputFormField } from "~/components/form-controls/input-fields/date-input-form-field";
import {
    ErrorMessage,
    FieldContainer,
} from "~/components/form-controls/common";
import type { IconType } from "~/types";
import Label from "~/components/form-controls/label";
import { TextInputBasic } from "~/components/form-controls/input-fields/text-input-basic";
import { TextInputWithPrefix } from "~/components/form-controls/input-fields/text-input-with-prefix";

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

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, "prefix"> {
    type?: InputType;
    _prefix?: IconType | string;
    currency?: "Tsh" | "$";
    wrapperClassName?: string;
    labelClassName?: string;
    label: string;
    hasError?: boolean;
    errorMessage?: string;
    optional?: boolean;
}

/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
const inputTypeMap: Record<InputType, ComponentType<any>> = {
    currency: CurrencyInput,
    date: TextInputBasic,
    email: TextInputBasic,
    number: TextInputBasic,
    password: TextInputBasic,
    phone: CustomPhoneInput,
    text: TextInputBasic,
    time: TextInputBasic,
    "with-prefix": TextInputWithPrefix,
};

const TextInputField = forwardRef<HTMLInputElement, Props>(
    (
        {
            type = "text",
            label,
            _prefix,
            currency,
            optional,
            wrapperClassName,
            labelClassName,
            errorMessage,
            ...props
        },
        ref
    ) => {
        const InputComponent = inputTypeMap[type] || TextInputBasic;

        return (
            <FieldContainer className={wrapperClassName}>
                <Label
                    label={label}
                    className={labelClassName}
                    optional={optional}
                />
                <InputComponent
                    type={type}
                    prefixcomponent={_prefix}
                    currency={currency}
                    ref={ref}
                    {...props}
                />
                <ErrorMessage message={errorMessage} />
            </FieldContainer>
        );
    }
);

TextInputField.displayName = "TextInputField";

export default TextInputField;
