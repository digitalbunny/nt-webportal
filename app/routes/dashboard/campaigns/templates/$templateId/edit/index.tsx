import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import TemplateForm from "~/routes/dashboard/campaigns/templates/new";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const templateId = String(params.templateId);
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.put(`/templates/update/${templateId}`, {
        onSuccessRedirectUrl: "/dashboard/campaigns/templates",
        successMessage: "Successfully updated template",
    });
};

export default TemplateForm;
