import { CheckIcon } from "~/components/icons";
import { cn } from "~/utils/cn";
import type { FC } from "react";
import type { SelectInputOptionType } from "r3-utils/zod-common";

interface Props {
    option: SelectInputOptionType;
    selected: boolean;
}

const ComboboxDefaultOption: FC<Props> = ({ option, selected }) => {
    return (
        <div className={"flex items-center gap-2"}>
            <CheckIcon
                className={cn("size-4 opacity-0", { "opacity-100": selected })}
            />
            <p className={"text-sm"}>{option.label}</p>
        </div>
    );
};
export default ComboboxDefaultOption;
