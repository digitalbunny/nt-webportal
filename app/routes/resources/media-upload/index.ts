import { type ActionFunctionArgs, useFetcher } from "react-router";
import type { APIResponse, MediaUploadResponse } from "~/types";
import { ApiRequest } from "~/utils/api-request/api-request.server";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.post("/files/upload", {
        isFormData: true,
        successMessage: "Successfully updated avatar image",
    });
};

export const useUploadMediaAction = () => {
    const fetcher = useFetcher<APIResponse<MediaUploadResponse>>();
    const isUploading = fetcher.state !== "idle";

    const upload = (files: File[]) => {
        const formData = new FormData();
        files.forEach((file) => formData.append("file", file));

        fetcher.submit(formData, {
            action: "/resources/media-upload",
            encType: "multipart/form-data",
            method: "post",
        });
    };

    return {
        data: fetcher.data?.data,
        error: fetcher.data,
        isUploading,
        upload,
    };
};
