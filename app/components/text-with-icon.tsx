import { cn } from "~/utils";
import type { FC } from "react";
import type { IconType } from "~/types";

export interface TextWithIconProps {
    Icon: IconType;
    text: string;
    textClassName?: string;
    iconClassName?: string;
}

const TextWithIcon: FC<TextWithIconProps> = ({
    Icon,
    text,
    textClassName,
    iconClassName,
}) => {
    return (
        <div className={"flex w-fit items-center gap-2"}>
            <Icon
                strokeWidth={1.5}
                className={cn("size-4 text-gray-400", iconClassName)}
            />
            <p className={cn("text-sm text-gray-400", textClassName)}>{text}</p>
        </div>
    );
};
export default TextWithIcon;
