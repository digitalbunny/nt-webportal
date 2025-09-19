import { type FC, useEffect, useRef } from "react";
import { getContrastingTextColor } from "~/utils/color-util";
import LoadingMessage from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/chat-section/loading-message";
import MessageCard from "~/components/cards/message-card";
import MessageContentCard from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/chat-section/message-card";
import { useGetPreviewMessageList } from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/resources";
import { usePreviewContext } from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/preview-context";

const MessagesSection: FC<{ session: string }> = ({ session }) => {
    const { messageList, isLoadingMessages, isFetching } =
        useGetPreviewMessageList(session) || {};

    const {
        addedMessage,
        chatbotCustomization,
        isSubmitting,
        setIsLoading,
        customThemes,
    } = usePreviewContext();
    const messagesContainerRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        if (messagesContainerRef.current) {
            messagesContainerRef.current.scrollTop =
                messagesContainerRef.current.scrollHeight;
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [messageList?.data?.length, addedMessage]);

    useEffect(() => {
        setIsLoading(isLoadingMessages || isFetching || false);
    }, [isLoadingMessages, isFetching, setIsLoading]);

    return (
        <div
            ref={messagesContainerRef}
            className={
                "no-scrollbar flex h-full w-full flex-col-reverse gap-6 overflow-y-scroll py-4"
            }
        >
            <LoadingMessage
                loading={isSubmitting}
                brandColor={customThemes?.botMessageBackground}
            />
            {addedMessage && <MessageContentCard {...addedMessage} />}
            {messageList?.data.map((message) => (
                <MessageContentCard key={message.id} {...message} />
            ))}
            <MessageCard
                text={
                    chatbotCustomization?.welcomeMessage ||
                    "Hello👋, How can I assist you today"
                }
                textClassName={`text-xs border-none`}
                style={{
                    backgroundColor: customThemes.botMessageBackground,
                    color: getContrastingTextColor(
                        customThemes.botMessageBackground!
                    ),
                }}
                className={"max-w-[250px]"}
            />
        </div>
    );
};

export default MessagesSection;
