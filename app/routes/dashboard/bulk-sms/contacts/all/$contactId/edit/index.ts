import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import ContactForm from "~/routes/dashboard/bulk-sms/contacts/all/new";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const contactId = String(params.contactId);
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.patch(`/contacts/${contactId}`, {
        onErrorRedirectUrl: `/dashboard/bulk-sms/contacts/all/${contactId}/edit`,
        onSuccessRedirectUrl: "/dashboard/bulk-sms/contacts/all",
        successMessage: "Successfully updated a contact",
    });
};

export default ContactForm;
