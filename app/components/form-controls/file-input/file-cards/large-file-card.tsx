import Card from "~/components/card";
import { cn } from "~/utils/cn";
import type { FileCardProps } from "~/components/form-controls/file-input/file-cards/types";
import { RingSpinnerIcon } from "~/components/icons";

const LargeFileCard = (props: FileCardProps) => {
    return (
        <Card
            className={cn(
                "relative flex-1 cursor-pointer space-y-4 rounded-xl py-4 text-center text-xs",
                "border-dashed border-gray-300 text-gray-500",
                { "bg-primary/50": props.isDragActive },
                { "bg-primary/80": props.loading },
                { "border-red-500": props.hasError },
                props.className
            )}
        >
            <div className={"center"}>
                {props.loading ? (
                    <RingSpinnerIcon className={"size-4"} />
                ) : (
                    <div className="max-w-max rounded-3xl bg-gray-200 px-4 py-2 font-medium text-gray-600">
                        Choose a file
                    </div>
                )}
            </div>
            <div className={"space-y-2"}>
                <p>
                    <span>or </span>
                    <span className={"pr-1 font-semibold text-gray-800"}>
                        Drag and Drop a file here
                    </span>
                    <span>or drag and drop</span>
                </p>
                <p>
                    {props.placeholder ??
                        `SVG, PNG, JPG or GIF (max. file size: ${props.fileSize} MB)`}{" "}
                </p>
            </div>
        </Card>
    );
};

export default LargeFileCard;
