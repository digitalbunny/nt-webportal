import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import SmsRateForm from "~/routes/admin/settings/sms-rates/new";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const smsRateId = String(params.smsRateId);
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.put(`/schemes/pricing/update/${smsRateId}`, {
        onErrorRedirectUrl: `/admin/settings/sms-rates/${smsRateId}`,
        onSuccessRedirectUrl: "/admin/settings/sms-rates",
        successMessage: "Successfully updated a sms rates",
    });
};

export default SmsRateForm;
