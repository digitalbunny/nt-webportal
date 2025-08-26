import { type ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { useAlerts } from "~/providers/alerts";
import { useSubmitData } from "r3-utils/hooks";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const templateId = params.templateId;

    if (!templateId) {
        throw new Error("Template ID is missing");
    }

    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.remove(`/templates/${templateId}`, {
        onErrorRedirectUrl: "/dashboard/bulk-sms/campaigns/templates",
        onSuccessRedirectUrl: "/dashboard/bulk-sms/campaigns/templates",
        successMessage: "Successfully deleted the template",
    });
};

export function useDeleteTemplate() {
    const { confirm } = useAlerts();
    const submit = useSubmitData();

    async function handleDelete(template: number) {
        const confirmed = await confirm({
            cancelText: "Cancel",
            message:
                "Are you sure you want to delete this Template and it's associated informations!.",
            title: "Deletion",
            type: "danger",
        });

        if (confirmed) {
            submit(null, {
                action: `/dashboard/bulk-sms/campaigns/templates/${template}/delete`,
                method: "DELETE",
            });
        }
    }

    return { handleDelete };
}
