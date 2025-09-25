import FAQs, {
    ErrorBoundary,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/faqs";
import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const faqId = params.faqId;
    const chatbotId = params.chatbotId;
    return await apiRequest.patch(`/faqs/${faqId}`, {
        onErrorRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/faqs`,
        onSuccessRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/faqs`,
        successMessage: "Successfully Updated FAQ!",
    });
};

export { ErrorBoundary };

export default FAQs;
