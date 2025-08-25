import { type Control, Controller } from "react-hook-form";
import {
    DragAndDropFileInput,
    type DragAndDropFileInputProps,
} from "~/components/form-controls/file-input/drag-&-drop-file-input-field";
import { type FC, useEffect } from "react";
import { useUploadMediaAction } from "~/routes/resources/media-upload";

interface DocumentUploaderProps
    extends Omit<DragAndDropFileInputProps, "onChange"> {
    onChange: (value: { url: string; name: string }) => void;
}

export const FileUploader: FC<DocumentUploaderProps> = ({
    onChange,
    ...rest
}) => {
    const { isUploading, upload, data } = useUploadMediaAction();

    useEffect(() => {
        if (data) {
            const response = {
                name: String(data.fileName),
                url: data.fileUrl,
            };
            console.log(["File input response"], response);
            onChange?.(response);
        }
    }, [data, onChange]);

    const handleFileChange = (file: File) => {
        upload([file]);
    };

    return (
        <DragAndDropFileInput
            {...rest}
            onChange={handleFileChange}
            loading={isUploading}
        />
    );
};

export interface FileInputFieldProps
    extends Omit<DragAndDropFileInputProps, "name" | "onBlur"> {
    control: Control;
    name: string;
}

const DragAndDropFileInputField: FC<FileInputFieldProps> = (props) => {
    const { control, name, ...rest } = props;
    return (
        <Controller
            name={name}
            control={control}
            render={({ field: { onChange } }) => (
                <FileUploader {...rest} onChange={({ url }) => onChange(url)} />
            )}
        />
    );
};
export default DragAndDropFileInputField;
