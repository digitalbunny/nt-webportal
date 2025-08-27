import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import ContactGroupForm from "~/routes/dashboard/bulk-sms/contacts/groups/new";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const groupId = String(params.groupId);
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.patch(`/groups/${groupId}`, {
        onSuccessRedirectUrl: "/dashboard/bulk-sms/contacts/groups",
        successMessage: "Successfully edited a contact group",
    });
};

export default ContactGroupForm;
