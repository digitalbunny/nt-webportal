import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { useAlerts } from "~/providers/alerts";
import { useSubmitData } from "r3-utils/hooks";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const senderId = String(params.senderId);
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.remove(`/sender-ids/delete/${senderId}`, {
        onErrorRedirectUrl: "/dashboard/bulk-sms/sender-ids/",
        onSuccessRedirectUrl: "/dashboard/bulk-sms/sender-ids/",
        successMessage: "Successfully deleted a sender id",
    });
};

export function useDeleteSenderId() {
    const { confirm } = useAlerts();
    const submit = useSubmitData();

    async function handleDelete(senderId: number) {
        const confirmed = await confirm({
            cancelText: "Cancel",
            message:
                "Are you sure you want to delete this sender id and it's associated informations!.",
            title: "Deletion",
            type: "danger",
        });

        if (confirmed) {
            submit(null, {
                action: `/dashboard/bulk-sms/sender-ids/${senderId}/delete`,
                method: "DELETE",
            });
        }
    }

    return { handleDelete };
}
