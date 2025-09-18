import { cn } from "~/utils";
import type { ConversationMessageType } from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/resources";
import type { FC } from "react";
import { getContrastingTextColor } from "~/utils/color-util";
import MessageCard from "~/components/cards/message-card";
import { useGetChatbotStyleFromCustomization } from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/resources";

const MessageContentCard: FC<ConversationMessageType> = (message) => {
    const { chatbotStyles } = useGetChatbotStyleFromCustomization();
    const { userMessageBackground, botMessageBackground } =
        chatbotStyles?.data.coloursThemes || {};

    const background =
        message.senderType == "user"
            ? userMessageBackground
            : botMessageBackground;

    return (
        <div
            className={cn(
                "flex w-full",
                message.senderType == "user" ? "justify-end" : "justify-start"
            )}
        >
            <MessageCard
                style={{
                    backgroundColor: background,
                    color: getContrastingTextColor(background || "#ffffff")
                        ? "white"
                        : "black",
                }}
                text={message.content}
                textClassName={"text-xs border-none"}
                {...(message.senderType == "user" && {
                    reverse: true,
                })}
                className={"w-fit max-w-[75%]"}
            >
                <div
                    className={cn(
                        "flex items-center gap-2",
                        message.senderType == "user"
                            ? "justify-end"
                            : "justify-start"
                    )}
                ></div>
            </MessageCard>
        </div>
    );
};
export default MessageContentCard;
