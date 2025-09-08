import { type ActionFunctionArgs, useFetcher } from "react-router";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import type { APIResponse, MediaUploadResponse } from "~/types";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);

    return await apiRequest.post("/upload", {
        isFormData: true,
        successMessage: "Successfully uploaded image",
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

    console.log("======uploaded file", fetcher.data?.data);

    return {
        data: fetcher.data?.data,
        error: fetcher.data,
        isUploading,
        upload,
    };
};
