import {
    type ChangeEvent,
    createContext,
    type Dispatch,
    type FC,
    useContext,
    useEffect,
} from "react";
import Card from "~/components/card";
import { CardText } from "~/components/form-controls/avatar-input/card-text";
import { cn } from "~/utils";
import { FieldContainer } from "~/components/form-controls/common";
import { ImagePreview } from "~/components/form-controls/avatar-input/image-preview";
import Label from "~/components/form-controls/label";
import { useHandleFileInput } from "~/hooks/useFileInput";
import { useUploadMediaAction } from "~/routes/resources/media-upload";

export interface AvatarInputProps {
    className?: string;
    labelClassName?: string;
    label: string;
    hasError?: boolean;
    onChange?: (url: string) => void;
    defaultValue?: string;
    innerWrapperClassName?: string;
}

interface AvatarInputContextType
    extends Omit<AvatarInputProps, "onChange" | "defaultValue"> {
    handleInputChange: (event: ChangeEvent<HTMLInputElement>) => void;
    selectedFile?: File;
    setSelectedFile: Dispatch<File | undefined>;
    isUploading: boolean;
    imageUrl: string;
}

const AvatarInputContext = createContext<AvatarInputContextType | undefined>(
    undefined
);

const AvatarInput: FC<AvatarInputProps> = ({
    onChange,
    defaultValue,
    label,
    className,
    labelClassName,
    hasError,
    innerWrapperClassName,
}) => {
    const { upload, isUploading, data } = useUploadMediaAction();

    const { handleInputChange, selectedFile, setSelectedFile } =
        useHandleFileInput({
            onChange: (value) => upload([value]),
        });

    useEffect(() => {
        if (data && onChange) {
            onChange(data?.url);
        }
    }, [data, onChange]);

    //💡Update on change callback whenever default value change
    useEffect(() => {
        if (defaultValue) onChange?.(defaultValue);
    }, [defaultValue, onChange]);

    const imageUrl = selectedFile
        ? URL.createObjectURL(selectedFile)
        : defaultValue || "";

    const value = {
        className,
        handleInputChange,
        imageUrl,
        isUploading,
        label,
        labelClassName,
        selectedFile,
        setSelectedFile,
    };

    return (
        <AvatarInputContext.Provider value={value}>
            <FieldContainer className={className}>
                <Label className={cn("pb-1.5", labelClassName)} label={label} />

                <label
                    htmlFor="file"
                    className={cn("w-full flex-1", {
                        "pointer-events-none": isUploading,
                    })}
                >
                    <input
                        onChange={handleInputChange}
                        id="file"
                        type="file"
                        hidden
                        accept="image/*"
                    />
                    <Card
                        className={cn(
                            "relative flex cursor-pointer items-center gap-3 space-y-1 rounded-xl border-none bg-white p-2 font-light text-gray-600 hover:bg-gray-50",
                            innerWrapperClassName,
                            { "bg-gray-100": isUploading },
                            { "border-red-500": hasError }
                        )}
                    >
                        <ImagePreview />
                        <CardText />
                    </Card>
                </label>
            </FieldContainer>
        </AvatarInputContext.Provider>
    );
};

export const useAvatarProfileInput = (): AvatarInputContextType => {
    const context = useContext(AvatarInputContext);

    if (!context) {
        throw new Error(
            "useUploadProfile must be used within an UploadProfileProvider"
        );
    }
    return context;
};

export default AvatarInput;
