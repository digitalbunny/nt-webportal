import ChatPage from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/chat-section/chat-page";
import CustomerConversationDetails from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/customer-details/customer-conversation-details";
import { GeneralErrorBoundary } from "~/components/error-boundary";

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
