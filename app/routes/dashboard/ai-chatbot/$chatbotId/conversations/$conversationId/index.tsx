import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { type ActionFunctionArgs } from "react-router";
import ChatPage from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/chat-section/chat-page";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { useGetChatbotStyleFromCustomization } from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/resources";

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
    const { chatbotStyles } = useGetChatbotStyleFromCustomization();

    return (
        <div className={"flex h-full w-full flex-col overflow-hidden"}>
            <div
                className={
                    "flex items-center gap-2 border-b border-gray-200 bg-white px-4 py-4"
                }
            >
                <div className={"bg-secondary-500 size-3 rounded-full"} />
                <h1 className={"flex-shrink-0 text-lg font-medium"}>
                    {chatbotStyles?.data.chatbotName || "Bot"} is Active
                </h1>
            </div>
            <ChatPage />
        </div>
    );
};

export default ConversationDetails;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
