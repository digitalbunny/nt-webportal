import {
    RemoveUploadedFile,
    UploadingFileLoading,
} from "~/components/form-controls/avatar-input/card-text";
import Avatar from "~/components/avatar";
import { useAvatarProfileInput } from "~/components/form-controls/avatar-input/avatar-input";

export const ImagePreview = () => {
    const { imageUrl, isUploading, selectedFile, setSelectedFile } =
        useAvatarProfileInput();

    return (
        <div>
            <Avatar
                avatarClassName={"object-contain"}
                url={imageUrl}
                name={"profile image"}
                size={60}
            ></Avatar>

            {isUploading && <UploadingFileLoading />}
            {selectedFile && !isUploading && (
                <RemoveUploadedFile
                    onClick={() => setSelectedFile(undefined)}
                />
            )}
        </div>
    );
};
