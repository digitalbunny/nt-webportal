import { useEffect, useRef } from "react";
import MessageContentCard from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/chat-section/message-card";
import { RingSpinnerIcon } from "~/components/icons";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useGetMessageList } from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/resources";

const ChatPage = () => {
    const { hasMore, loadMoreRef, messageList, isLoadingMessages } =
        useGetMessageList();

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
        shouldShow: !messageList.length && !isLoadingMessages,
    });

    useEffect(() => {
        scrollToBottom();
    }, [messageList]);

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
                    messageList.map((message) => (
                        <MessageContentCard {...message} key={message.id} />
                    ))
                )}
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
                <EmptyState />
            </div>
        </div>
    );
};

export default ChatPage;
