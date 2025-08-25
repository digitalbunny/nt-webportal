import { cn } from "~/utils/cn";
import type { IconType } from "~/types";
import { RadioGroup } from "@headlessui/react";
import React from "react";

export interface RadioOption {
    id: number | string;
    label: string;
    icon?: IconType;
}

interface RadioSelectorProps {
    value: string | undefined;
    onChange: (val: string | number) => void;
    options: RadioOption[];
}

export const RadioInput: React.FC<RadioSelectorProps> = ({
    value,
    onChange,
    options,
}) => {
    return (
        <RadioGroup value={value} onChange={onChange}>
            <div className="flex gap-4">
                {options.map((option) => (
                    <RadioGroup.Option
                        key={option.id}
                        value={option.id}
                        className={({ checked }) =>
                            cn(
                                "border-primary-100 flex w-fit cursor-pointer flex-row items-center gap-2 rounded-full border px-4 py-2",
                                checked ? "bg-primary-50" : "bg-transparent"
                            )
                        }
                    >
                        {({ checked }) => (
                            <>
                                {option.icon && (
                                    <span>
                                        <option.icon className={"size-5"} />
                                    </span>
                                )}
                                <span
                                    className={cn(
                                        "text-sm",
                                        checked
                                            ? "font-normal text-black"
                                            : "font-normal text-zinc-400"
                                    )}
                                >
                                    {option.label}
                                </span>
                            </>
                        )}
                    </RadioGroup.Option>
                ))}
            </div>
        </RadioGroup>
    );
};
