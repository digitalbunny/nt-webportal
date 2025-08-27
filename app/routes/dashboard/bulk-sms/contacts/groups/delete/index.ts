import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { useAlerts } from "~/providers/alerts";
import { useSubmitData } from "r3-utils/hooks";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const response = await apiRequest.post(`/groups/group-delete`, {
        onErrorRedirectUrl: "/dashboard/bulk-sms/contacts/groups",
        onSuccessRedirectUrl: "/dashboard/bulk-sms/contacts/groups",
        successMessage: "Successfully deleted a group!",
    });
    return response;
};

export function useDeleteGroup() {
    const { confirm } = useAlerts();
    const submit = useSubmitData();

    async function handleDelete(groupId: number[]) {
        const confirmed = await confirm({
            cancelText: "Cancel",
            message: `This group(s) will be deleted and removed. Do you want to continue?`,
            title: "Deletion",
            type: "danger",
        });

        if (confirmed) {
            submit(
                {
                    groupIds: groupId,
                },
                {
                    action: `/dashboard/bulk-sms/contacts/groups/delete`,
                    method: "DELETE",
                }
            );
        }
    }

    return { handleDelete };
}
