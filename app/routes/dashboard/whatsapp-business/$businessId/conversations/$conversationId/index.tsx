import { useEffect, useRef } from "react";
import { type ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import ChatbotInput from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/chat-section/chat-message-input";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { MessageContentCard } from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/chat-section/chat-page";
import { RingSpinnerIcon } from "~/components/icons";
import { useGetWBMessageList } from "~/routes/dashboard/whatsapp-business/$businessId/conversations/$conversationId/resources";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const businessId = params.chatbotId;
    const conversationId = params.conversationId;

    return await apiRequest.post(
        `/message/${businessId}/session/${conversationId}`,
        {
            onSuccessRedirectUrl: `/dashboard/whatsapp-business/${businessId}/conversations/${conversationId}`,
            successMessage: "Message sent successfully!",
        }
    );
};

const WBConversationPage = () => {
    const { messageList, isLoadingMessages, isFetching } =
        useGetWBMessageList();

    const isLoading = isLoadingMessages || isFetching;

    const messagesContainerRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        if (messagesContainerRef.current) {
            messagesContainerRef.current.scrollTop =
                messagesContainerRef.current.scrollHeight;
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [messageList?.data]);

    return (
        <div
            className={
                "bg-primary-50 col-span-2 flex h-full flex-col overflow-y-scroll"
            }
        >
            <div
                ref={messagesContainerRef}
                className={
                    "no-scrollbar flex size-full flex-col-reverse gap-6 overflow-y-scroll p-4"
                }
            >
                {isLoading ? (
                    <div className={"center h-full"}>
                        <RingSpinnerIcon className={"size-12"} />
                    </div>
                ) : (
                    messageList?.data.map((message) => (
                        <MessageContentCard {...message} key={message.id} />
                    ))
                )}
            </div>
            <ChatbotInput />
        </div>
    );
};

export default WBConversationPage;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
