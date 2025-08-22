import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import type { ActionFunctionArgs } from "react-router";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const chatbotId = params.chatbotId;

    return await apiRequest.post(`/knowledge/website/${chatbotId}`, {
        onErrorRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/links`,
        onSuccessRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/links`,
        successMessage: "Successfully initiated retraining for the URL.",
    });
};
