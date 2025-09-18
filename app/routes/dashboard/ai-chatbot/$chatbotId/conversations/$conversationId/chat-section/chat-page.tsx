import { useEffect, useRef } from "react";
import MessageContentCard from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/chat-section/message-card";
import { RingSpinnerIcon } from "~/components/icons";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useGetMessageList } from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/resources";
import { useParams } from "react-router";

const ChatPage = () => {
    const { conversationId } = useParams();
    const { messageList, isLoadingMessages } = useGetMessageList({
        conversationId: conversationId,
    });

    const messagesContainerRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        if (messagesContainerRef.current) {
            messagesContainerRef.current.scrollTop =
                messagesContainerRef.current.scrollHeight;
        }
    };

    const EmptyState = useEmptyState({
        illustration: "/images/empty-chat.png",
        illustrationClassName: "h-44 w-auto",
        noDataText: `There is no messages found in this session at the moment.`,
        noDataTitle: "No Messages Available!",
        shouldShow: !messageList?.data.length && !isLoadingMessages,
    });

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
                {isLoadingMessages ? (
                    <div className={"center h-full"}>
                        <RingSpinnerIcon className={"size-12"} />
                    </div>
                ) : (
                    messageList?.data.map((message) => (
                        <MessageContentCard {...message} key={message.id} />
                    ))
                )}
                <EmptyState />
            </div>
        </div>
    );
};

export default ChatPage;
