// import Card from "~/components/cards/card";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import ChipButton from "~/components/buttons/chip-button";
import { cn } from "~/utils/cn";
import type { FC } from "react";
import { FieldContainer } from "~/components/form-controls/common";
import Label from "~/components/form-controls/label";
import { useComboboxContext } from "~/components/form-controls/combobox/combobox-provider";

interface Props {
    wrapperClassName?: string;
    placeholder?: string;
    hasError?: boolean;
    disabled?: boolean;
    label?: string;
}

export const MultiSelectTrigger: FC<Props> = ({
    placeholder,
    wrapperClassName,
    hasError,
    disabled,
    label,
}) => {
    const { selectedOptions, removeOption } = useComboboxContext();

    const moreItems = selectedOptions.length - 3;
    const hasSelectedOptions = !!selectedOptions.length;

    return (
        <FieldContainer className={wrapperClassName}>
            <Label label={label ?? "Select Items"} />
            <div
                className={cn(
                    "items-between flex rounded-3xl border border-gray-200 px-4 py-2",
                    { "py-2.5": !hasSelectedOptions },
                    { "border-rose-500": hasError },
                    { "cursor-not-allowed bg-gray-100": disabled }
                )}
            >
                <div className={"flex gap-2"}>
                    {!hasSelectedOptions && (
                        <p className={"text-muted text-sm font-light"}>
                            {placeholder ?? "Select"}
                        </p>
                    )}
                    {selectedOptions.slice(0, 3).map((option) => (
                        <ChipButton
                            onClick={() => removeOption(option)}
                            label={option.label}
                            key={option.value}
                        />
                    ))}
                </div>

                <div className={"flex items-center gap-2"}>
                    {moreItems >= 1 && (
                        <p className={"text-primary space-x-1 text-xs"}>
                            <span className={"font-medium"}>+{moreItems}</span>
                            <span>more</span>
                        </p>
                    )}
                    <ChevronDownIcon
                        strokeWidth={2}
                        className={"size-5 text-gray-500"}
                    />
                </div>
            </div>
        </FieldContainer>
    );
};
