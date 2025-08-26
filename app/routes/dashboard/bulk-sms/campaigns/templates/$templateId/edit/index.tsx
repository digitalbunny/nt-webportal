import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import TemplateForm from "~/routes/dashboard/bulk-sms/campaigns/templates/new";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const templateId = String(params.templateId);
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.patch(`/templates/${templateId}`, {
        onErrorRedirectUrl: "/dashboard/bulk-sms/campaigns/templates",
        onSuccessRedirectUrl: "/dashboard/bulk-sms/campaigns/templates",
        successMessage: "Successfully updated template",
    });
};

export default TemplateForm;
