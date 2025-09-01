import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import SenderIdForm from "~/routes/dashboard/bulk-sms/sender-ids/new";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const senderId = String(params.senderId);
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.put(`/sender-ids/update/${senderId}`, {
        onSuccessRedirectUrl: "/dashboard/bulk-sms/sender-ids/",
        successMessage: "Successfully updated a sender id information",
    });
};

export default SenderIdForm;
