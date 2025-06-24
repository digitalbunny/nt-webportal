import type { FC, MouseEvent } from "react";
import IconButton from "~/components/buttons/icon-button";
import { XMarkIcon } from "@heroicons/react/24/outline";

type ChipButtonProp = {
    label: string;
    onClick?: VoidFunction;
};

export const ChipButton: FC<ChipButtonProp> = ({ label, onClick }) => {
    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        e.preventDefault();
        onClick?.();
    };
    return (
        <div className="bg-secondary-600 flex w-fit items-center gap-1.5 overflow-hidden rounded-lg px-2 py-1 text-xs text-gray-100">
            <p className="max-w-16 truncate">{label}</p>
            <IconButton
                icon={<XMarkIcon className="size-2.5" />}
                onClick={handleClick}
                className="hover:text-secondary-600 rounded-sm p-0.5 text-white"
            />
        </div>
    );
};

export default ChipButton;
