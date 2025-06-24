import type { ChangeEvent, FC } from "react";
import type { DropzoneInputProps, DropzoneRootProps } from "react-dropzone";
import {
    type FileCardOptions,
    renderFileCard,
} from "~/components/form-controls/file-input/file-cards";
import { cn } from "~/utils/cn";

const MAX_SIZE_IN_MB = 1;

export type HandleInputChangeFunction = (
    e: ChangeEvent<HTMLInputElement>
) => void;

interface DragAndDropCardProps {
    getRootProps?: <T extends DropzoneRootProps>(props?: T) => T;
    getInputProps?: <T extends DropzoneInputProps>(props?: T) => T;
    loading?: boolean;
    isDragActive?: boolean;
    handleInputChange: HandleInputChangeFunction;
    className?: string;
    fileCardOption?: FileCardOptions;
    accept?: string;
    placeholder?: string;
    hasError?: boolean;
}

const DragAndDropCard: FC<DragAndDropCardProps> = ({
    getInputProps,
    isDragActive,
    handleInputChange,
    className,
    loading,
    placeholder,
    hasError,
    fileCardOption = "large",
    accept = "image/*",
}) => {
    return (
        <label
            htmlFor={"file"}
            className={cn("w-full flex-1", {
                "pointer-events-none": loading,
            })}
        >
            <input
                hidden
                id={"file"}
                type={"file"}
                accept={accept}
                onChange={handleInputChange}
                {...getInputProps}
            />

            {renderFileCard({
                type: fileCardOption,
                props: {
                    fileSize: MAX_SIZE_IN_MB,
                    placeholder: placeholder,
                    className:
                        fileCardOption == "large" ? className : undefined,
                    isDragActive: isDragActive,
                    loading: loading,
                    hasError: hasError,
                },
            })}
        </label>
    );
};
export default DragAndDropCard;
