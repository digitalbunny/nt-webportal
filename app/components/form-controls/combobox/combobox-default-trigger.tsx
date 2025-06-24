import { ChevronDownIcon } from "@heroicons/react/24/outline";
import type { FC } from "react";
import { FieldContainer } from "~/components/form-controls/common";
import type { IconType } from "~/types";
import Label from "~/components/form-controls/label";
import { TextInputWithPrefix } from "~/components/form-controls/input-fields/text-input-with-prefix";
import { useComboboxContext } from "~/components/form-controls/combobox/combobox-provider";
import { UserIcon } from "~/components/icons";

interface Props {
    Icon?: IconType | string;
    placeholder?: string;
    wrapperClassName?: string;
    label?: string;
    hasError?: boolean;
    disabled?: boolean;
}

export const ComboboxDefaultTrigger: FC<Props> = ({
    Icon = UserIcon,
    placeholder = "Select user",
    wrapperClassName,
    hasError,
    label,
    disabled,
}) => {
    const { selectedOptions } = useComboboxContext();

    return (
        <FieldContainer className={wrapperClassName}>
            {label && (
                <Label
                    label={label}
                    className={"text-[13.5px] font-normal text-gray-700"}
                />
            )}

            <div className={"relative"}>
                <TextInputWithPrefix
                    prefixcomponent={Icon}
                    placeholder={placeholder}
                    hasError={hasError}
                    disabled={disabled}
                    value={
                        selectedOptions.length
                            ? selectedOptions[0].label
                            : undefined
                    }
                    className={
                        "border border-gray-200 bg-white text-gray-500 shadow-none placeholder:font-normal lg:py-2.5 xl:text-sm"
                    }
                />
                <ChevronDownIcon
                    strokeWidth={2}
                    className={
                        "absolute top-0 right-2 bottom-0 my-auto size-5 text-gray-500"
                    }
                />
            </div>
        </FieldContainer>
    );
};
