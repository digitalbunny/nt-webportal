import {
    type ConversationMessageType,
    useGetMessageList,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/resources";
import { type FC, useEffect, useRef } from "react";
import ChatbotInput from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/chat-section/chat-message-input";
import MessageCard from "~/components/cards/message-card";
import { RingSpinnerIcon } from "~/components/icons";
import { twMerge } from "tailwind-merge";
import { useParams } from "react-router";

const ChatPage = () => {
    const { conversationId } = useParams();
    const { messageList, isLoadingMessages, isFetching } = useGetMessageList({
        conversationId: conversationId,
    });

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
                className={
                    "flex items-center gap-2 border-b border-gray-200 bg-white px-4 py-4"
                }
            >
                <div className={"bg-secondary-500 size-3 rounded-full"} />
                <h1 className={"flex-shrink-0 text-lg font-medium"}>
                    Bot is Active
                </h1>
            </div>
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

export default ChatPage;

export const MessageContentCard: FC<ConversationMessageType> = (message) => {
    return (
        <div
            key={message.id}
            className={twMerge(
                "flex w-full",
                message.sender_type !== "user" ? "justify-end" : "justify-start"
            )}
        >
            <MessageCard
                text={message.content}
                textClassName={twMerge(
                    `text-xs border-none`,
                    message.sender_type !== "user"
                        ? "bg-secondary-200"
                        : "bg-gray-200"
                )}
                {...(message.sender_type !== "user" && {
                    reverse: true,
                })}
                className={"w-fit max-w-[75%]"}
            >
                <div
                    className={twMerge(
                        "flex items-center gap-2",
                        message.sender_type !== "user"
                            ? "justify-end"
                            : "justify-start"
                    )}
                >
                    <span className={"text-xs"}>{message.timestamp}</span>
                    <div className="h-0.5 w-0.5 bg-gray-800" />
                    <span className={"text-xs capitalize"}>
                        {message.sender || "Visitor"}
                    </span>
                </div>
            </MessageCard>
        </div>
    );
};
