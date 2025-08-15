import {
    DocumentArrowUpIcon,
    DocumentIcon,
    XMarkIcon,
} from "@heroicons/react/24/outline";
import AvatarCard from "~/components/cards/avatar-card";
import { cn } from "~/utils";
import DragAndDropCard from "~/components/form-controls/file-input/drag-and-drop-card";
import type { FC } from "react";
import type { FileCardOptions } from "~/components/form-controls/file-input/file-cards";
import Hide from "~/components/hide";
import IconButton from "~/components/buttons/icon-button";
import Label from "~/components/form-controls/label";
import { useHandleFileInput } from "~/hooks/useFileInput";

interface DefaultFileValue {
    url: string;
    name: string;
}

export interface DragAndDropFileInputProps {
    loading?: boolean;
    label?: string;
    accept?: string;
    placeholder?: string;
    hasError?: boolean;
    fileCardOption?: FileCardOptions;
    defaultFileValue?: DefaultFileValue;
    onChange?: (file: File) => void;
}

export const DragAndDropFileInput: FC<DragAndDropFileInputProps> = ({
    label,
    accept,
    loading,
    placeholder,
    fileCardOption,
    defaultFileValue,
    onChange: handleChange,
}) => {
    // TODO: Check how to use hook "useDragAndDropUpload" instead
    const { handleInputChange, selectedFile, setSelectedFile } =
        useHandleFileInput({
            onChange: handleChange,
        });

    const uploadedFileUrl = defaultFileValue?.url;
    // useEffect(() => {}, []);

    return (
        <div className={cn("group w-full cursor-pointer space-y-1.5")}>
            {label && (
                <Label
                    className={"mb-2 text-[13.5px] font-normal text-gray-700"}
                    label={label}
                />
            )}

            <Hide condition={!!selectedFile && !loading}>
                <DragAndDropCard
                    handleInputChange={handleInputChange}
                    loading={loading}
                    className={"py-8"}
                    accept={accept}
                    placeholder={placeholder ?? "PDF only (max. 1 MB)"}
                    fileCardOption={fileCardOption}
                />
            </Hide>

            {/* selected file */}
            <Hide condition={!selectedFile || loading}>
                <div
                    className={
                        "border-seashell relative rounded-lg border border-dashed border-gray-200 bg-white p-2"
                    }
                >
                    <AvatarCard
                        className={"text-gray-500"}
                        title={String(selectedFile?.name)}
                        titleClassName={"truncate w-full font-medium "}
                        description={uploadedFileUrl ?? ""}
                        avatar={
                            <div>
                                {loading ? (
                                    <DocumentArrowUpIcon className="size-4" />
                                ) : (
                                    <DocumentIcon className="size-4" />
                                )}
                            </div>
                        }
                    />
                    <IconButton
                        type="button"
                        icon={<XMarkIcon className="size-3" />}
                        className={cn(
                            "absolute top-1.5 right-1.5 shrink-0 text-gray-700"
                        )}
                        onClick={() => setSelectedFile(undefined)}
                    />
                </div>
            </Hide>
        </div>
    );
};
