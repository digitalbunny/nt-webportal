import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import ContactGroupForm from "~/routes/dashboard/bulk-sms/contacts/groups/new";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.post("/groups/create", {
        isFormData: true,
        onErrorRedirectUrl: "/dashboard/bulk-sms/campaigns/new",
        onSuccessRedirectUrl: "/dashboard/bulk-sms/campaigns/new",
        successMessage: "Successfully created a contact group",
    });
};

export default ContactGroupForm;
