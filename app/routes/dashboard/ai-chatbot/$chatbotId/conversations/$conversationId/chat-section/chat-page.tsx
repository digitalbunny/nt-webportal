import { useEffect, useRef } from "react";
import Avatar from "~/components/avatar";
import Card from "~/components/card";
import LinkButton from "~/components/buttons/link-button";
import MessageCard from "~/components/cards/message-card";
import { twMerge } from "tailwind-merge";
import { useGetMessageList } from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/resources";
import { useParams } from "react-router";

const ChatPage = () => {
    const { conversationId } = useParams();
    const { messageList } = useGetMessageList({
        conversationId: conversationId,
    });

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
                "bg-primary-50 col-span-2 flex h-full w-full flex-col overflow-hidden"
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
                className={
                    "bg-primary-50 relative flex h-full flex-1 flex-col justify-end overflow-y-scroll px-4"
                }
            >
                <div className={"flex h-fit max-h-full overflow-hidden"}>
                    <div
                        ref={messagesContainerRef}
                        className={
                            "no-scrollbar flex h-full w-full flex-col gap-6 overflow-y-scroll py-4"
                        }
                    >
                        {messageList?.data.map((message) => (
                            <div
                                key={message.id}
                                className={twMerge(
                                    "flex w-full",
                                    message.sender_type !== "user"
                                        ? "justify-end"
                                        : "justify-start"
                                )}
                            >
                                <MessageCard
                                    name={message.sender || "Visitor"}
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
                                        <span className={"text-xs"}>
                                            {message.timestamp}
                                        </span>
                                        <div className="h-0.5 w-0.5 bg-gray-800" />
                                        <span className={"text-xs"}>
                                            {message.sender || "Visitor"}
                                        </span>
                                    </div>
                                </MessageCard>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className={"mb-20 w-full bg-transparent px-4"}>
                <Card className={"relative h-24 w-full bg-white p-4"}>
                    <div className={"flex items-start gap-2"}>
                        <Avatar name={"John Doe"} />
                    </div>
                    <LinkButton
                        intent={"secondary"}
                        className={
                            "absolute right-2 bottom-2 rounded-full text-sm"
                        }
                    >
                        Send
                    </LinkButton>
                </Card>
            </div>
        </div>
    );
};

export default ChatPage;
