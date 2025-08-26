import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import ContactImportForm from "~/routes/dashboard/bulk-sms/contacts/all/import";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.post("/contacts/upload-file", {
        isFormData: true,
        onErrorRedirectUrl: "/dashboard/bulk-sms/campaigns/new",
        onSuccessRedirectUrl: "/dashboard/bulk-sms/campaigns/new",
        successMessage: "Successfully uploaded a contact",
    });
};

export default ContactImportForm;
