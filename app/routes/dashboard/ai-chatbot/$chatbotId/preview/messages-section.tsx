import { type FC, useEffect, useRef } from "react";
import { getContrastingTextColor } from "~/utils/color-util";
import LoadingMessage from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/chat-section/loading-message";
import MessageCard from "~/components/cards/message-card";
import MessageContentCard from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/chat-section/message-card";
import { RingSpinnerIcon } from "~/components/icons";
import { useGetPreviewMessageList } from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/resources";
import { usePreviewContext } from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/preview-context";

const MessagesSection: FC<{ session?: string }> = ({ session }) => {
    const { loadMoreRef, hasMore, messageList, isLoadingMessages, isFetching } =
        useGetPreviewMessageList(session) || {};

    const {
        addedMessage,
        chatbotCustomization,
        customThemes,
        isSubmitting,
        setIsLoading,
        setAddedMessage,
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
    }, [messageList?.length, addedMessage]);

    useEffect(() => {
        setIsLoading(isLoadingMessages || false);
        if (!(isLoadingMessages || isFetching)) {
            setAddedMessage(undefined);
        }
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
            {messageList.map((message) => (
                <MessageContentCard key={message.id} {...message} />
            ))}
            <div className={"flex h-fit w-full flex-col-reverse py-4"}>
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

            {hasMore && (
                <div
                    ref={loadMoreRef}
                    style={{ background: "transparent", height: "20px" }}
                >
                    {isLoadingMessages && (
                        <div className={"center"}>
                            <RingSpinnerIcon className={"size-4"} />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default MessagesSection;
