import { Command, Command as CommandPrimitive } from "cmdk";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
// import Checkbox from "~/components/form-controls/checkbox";
import { cn } from "~/utils/cn";
import type { SelectInputOptionType } from "r3-utils/zod-common";
import { useComboboxContext } from "~/components/form-controls/combobox/combobox-provider";

interface Props<T extends SelectInputOptionType>
    extends Omit<
        ComponentPropsWithoutRef<typeof CommandPrimitive.Item>,
        "children" | "value"
    > {
    value: T;
    children: (selected: boolean) => ReactNode;
}

export const ComboboxListItem = <T extends SelectInputOptionType>({
    children,
    value,
    ...rest
}: Props<T>) => {
    const { handleOptionSelect, isOptionSelected } = useComboboxContext();

    const selected = isOptionSelected(value);

    return (
        <Command.Item
            {...rest}
            value={JSON.stringify(value)}
            keywords={[value.label]}
            className={cn(
                "mb-1 flex cursor-pointer gap-2 rounded-md px-3 py-1 data-[selected=true]:bg-gray-100",
                {
                    "text-primary-900 bg-primary-100 data-[selected=true]:bg-primary-100":
                        selected,
                }
            )}
            onSelect={handleOptionSelect}
        >
            {/* {multiple && (
                <Checkbox
                    checked={selected}
                    className={"pointer-events-none"}
                />
            )} */}
            <div className={"flex-1"}>{children(selected)}</div>
        </Command.Item>
    );
};
