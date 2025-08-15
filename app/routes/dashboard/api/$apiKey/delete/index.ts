import { type ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { useAlerts } from "~/providers/alerts";
import { useSubmitData } from "r3-utils/hooks";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiKey = params.apiKey;

    if (!apiKey) {
        throw new Error("API Key ID is missing");
    }

    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.remove(`/api/api-key/${apiKey}`, {
        onErrorRedirectUrl: "/dashboard/api",
        onSuccessRedirectUrl: "/dashboard/api",
        successMessage: "Successfully deleted the API Key",
    });
};

export function useDeleteAPIKey() {
    const { confirm } = useAlerts();
    const submit = useSubmitData();

    async function handleDelete(apiKey: string) {
        const confirmed = await confirm({
            cancelText: "Cancel",
            message:
                "Are you sure you want to delete this API Key! This action cannot be undone.",
            title: "Deletion",
            type: "danger",
        });

        if (confirmed) {
            submit(null, {
                action: `/dashboard/api/${apiKey}/delete`,
                method: "DELETE",
            });
        }
    }

    return { handleDelete };
}
