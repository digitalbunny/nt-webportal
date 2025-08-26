import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { useAlerts } from "~/providers/alerts";
import { useSubmitData } from "r3-utils/hooks";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const response = await apiRequest.post(`/contacts/bulk-delete`, {
        onErrorRedirectUrl: "/dashboard/bulk-sms/contacts/all",
        onSuccessRedirectUrl: "/dashboard/bulk-sms/contacts/all",
        successMessage: "Successfully deleted a contact",
    });
    return response;
};

export function useDeleteContact() {
    const { confirm } = useAlerts();
    const submit = useSubmitData();

    async function handleDelete(contactId: string[]) {
        const confirmed = await confirm({
            cancelText: "Cancel",
            message: `This contact(s) will be deleted and removed from all associated groups. Do you want to continue?`,
            title: "Deletion",
            type: "danger",
        });

        if (confirmed) {
            submit(
                {
                    contactIds: contactId,
                },
                {
                    action: `/dashboard/bulk-sms/contacts/all/delete`,
                    method: "DELETE",
                }
            );
        }
    }

    return { handleDelete };
}
