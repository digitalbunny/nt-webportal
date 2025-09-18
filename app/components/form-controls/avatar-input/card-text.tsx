import type { FC, MouseEvent } from "react";
import { cn } from "~/utils";
import { RingSpinnerIcon } from "~/components/icons";
import { XMarkIcon } from "@heroicons/react/24/outline";

const MAX_SIZE_IN_MB = 2;

export const CardText: FC = () => (
    <div className={"space-y-1 text-xs"}>
        <p className={"font-medium"}>
            <span className={"text-primary pr-1"}>Click to upload</span>
            {/*<span>or drag and drop</span>*/}
        </p>
        <p className={"text-xs text-gray-500"}>
            SVG, PNG, JPG or GIF (max. {MAX_SIZE_IN_MB} MB)
        </p>
    </div>
);
export const UploadingFileLoading: FC = () => (
    <div
        className={cn(
            "center absolute inset-0 rounded-xl bg-black/30 backdrop-blur-sm"
        )}
    >
        <RingSpinnerIcon className={"size-4 text-white"} />
    </div>
);

export const RemoveUploadedFile: FC<{ onClick: VoidFunction }> = ({
    onClick,
}) => {
    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        e.preventDefault();
        onClick();
    };

    return (
        <button
            type="button"
            className="center absolute inset-0 rounded-full bg-black/30 p-1 opacity-0 backdrop-blur-sm group-hover:opacity-100"
            onClick={handleClick}
        >
            <XMarkIcon className="h-5 w-5 text-white" />
        </button>
    );
};
