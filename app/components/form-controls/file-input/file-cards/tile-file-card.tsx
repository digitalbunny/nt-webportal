import { FileUploadIcon, RingSpinnerIcon } from "~/components/icons";
import { cn } from "~/utils/cn";
import type { FileCardProps } from "~/components/form-controls/file-input/file-cards/types";

const TileFileCard = (props: FileCardProps) => {
    return (
        <div
            className={cn(
                "flex cursor-pointer gap-4 rounded-lg p-2 text-xs text-gray-500",
                "border border-dashed border-gray-300",
                { "bg-primary/50": props.isDragActive },
                { "bg-primary/80": props.loading },
                { "border-red-500": props.hasError },
                props.className
            )}
        >
            <div className={"center rounded-md bg-gray-100 p-2"}>
                <FileUploadIcon className="size-5" />
            </div>
            <div className={"shrink space-y-1 text-xs"}>
                {props.loading ? (
                    <RingSpinnerIcon className={"size-4"} />
                ) : (
                    <h5 className="font-medium text-gray-700">Choose a file</h5>
                )}
                <p>
                    {props.placeholder ??
                        `SVG, PNG, JPG or GIF (max. file size: ${props.fileSize} MB)`}{" "}
                </p>
            </div>
        </div>
    );
};

export default TileFileCard;
