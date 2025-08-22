import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { type ActionFunctionArgs } from "react-router";
import ChatPage from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/chat-section/chat-page";
import CustomerConversationDetails from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/customer-details/customer-conversation-details";
import { GeneralErrorBoundary } from "~/components/error-boundary";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);

    const chatbotId = params.chatbotId;
    const conversationId = params.conversationId;

    return await apiRequest.post(
        `/message/${chatbotId}/session/${conversationId}`,
        {
            onSuccessRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/conversations/${conversationId}`,
            successMessage: "Message sent successfully!",
        }
    );
};

const ConversationDetails = () => {
    return (
        <div className={"grid h-full grid-cols-3 overflow-hidden"}>
            <ChatPage />
            <CustomerConversationDetails />
        </div>
    );
};

export default ConversationDetails;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
