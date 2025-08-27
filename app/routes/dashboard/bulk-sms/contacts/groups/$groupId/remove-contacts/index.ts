import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { useAlerts } from "~/providers/alerts";
import { useSubmitData } from "r3-utils/hooks";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const groupId = String(params.groupId);
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.post(`/groups/${groupId}/remove-contacts`, {
        onErrorRedirectUrl: `/dashboard/bulk-sms/contacts/groups/${groupId}`,
        onSuccessRedirectUrl: `/dashboard/bulk-sms/contacts/groups/${groupId}`,
        successMessage: "Successfully removed contact from group!",
    });
};

export function useRemoveContact() {
    const { confirm } = useAlerts();
    const submit = useSubmitData();

    async function remove(groupId: string, contactIds: string[]) {
        const confirmed = await confirm({
            cancelText: "Cancel",
            message:
                "Are you sure you want to remove this contact in this groups!",
            title: "Remove Contact",
            type: "danger",
        });

        if (confirmed) {
            submit(
                { contactIds },
                {
                    action: `/dashboard/bulk-sms/contacts/groups/${groupId}/remove-contacts`,
                    method: "POST",
                }
            );
        }
    }

    return { remove };
}
