import { type Control, useController } from "react-hook-form";
import { type FC, forwardRef } from "react";
import { type NumberFormatValues, NumericFormat } from "react-number-format";
import { TextInputWithPrefix } from "~/components/form-controls/input-fields/text-input-with-prefix";

interface Props {
    currency?: "Tsh" | "$";
    hasError?: boolean;
    wrapperClassName?: string;
    defaultValue?: number;
    className?: string;
    prefixClassName?: string;
    placeholder?: string;
    control: Control;
    name: string;
}

const CurrencyInput: FC<Props> = forwardRef<HTMLInputElement, Props>(
    (
        {
            currency = "Tsh",
            defaultValue,
            prefixClassName,
            control,
            name,
            ...rest
        },
        ref
    ) => {
        const {
            field: { onBlur: handleBlur, onChange: handleChange },
        } = useController({
            control,
            name,
        });

        const handleValueChange = (numberFormatValues: NumberFormatValues) => {
            const value = numberFormatValues.value; //💡none-formatted value
            handleChange(value);
        };

        return (
            <NumericFormat
                value={defaultValue}
                customInput={TextInputWithPrefix}
                {...rest}
                prefixcomponent={currency}
                thousandSeparator
                onValueChange={handleValueChange}
                getInputRef={ref}
                onBlur={handleBlur}
                prefixClassName={prefixClassName}
            />
        );
    }
);

CurrencyInput.displayName = "CurrencyInput";

export default CurrencyInput;
