import Avatar from "~/components/avatar";
import Card from "~/components/card";
import LinkButton from "~/components/buttons/link-button";
import MessageCard from "~/components/cards/message-card";
import { SendMessageIcon } from "~/components/icons";
import { useGetConversationDetails } from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/resources";

const ChatPage = () => {
    const { conversationDetails } = useGetConversationDetails();

    console.log(["messages in session"], conversationDetails?.data.Messages);

    return (
        <div className={"col-span-2 flex h-full w-full flex-col"}>
            <div
                className={
                    "flex items-center gap-2 border-b border-gray-200 px-4 py-4"
                }
            >
                <div className={"bg-secondary-500 size-3 rounded-full"} />
                <h1 className={"flex-shrink-0 text-lg font-medium"}>
                    Bot is Active
                </h1>
            </div>
            <div
                className={
                    "bg-primary-50 relative flex h-full flex-1 flex-col justify-end overflow-y-scroll px-4 pb-20"
                }
            >
                <div
                    className={
                        "flex flex-1 flex-col justify-end space-y-4 overflow-y-scroll"
                    }
                >
                    <div className={"mb-4 flex w-full justify-end"}>
                        {conversationDetails?.data?.Messages.map((message) => (
                            <MessageCard
                                key={message.Id}
                                name={message.Sender.name}
                                url={message.Sender.avatar}
                                text={message.Message}
                                textClassName={`text-xs border-none bg-secondary-200`}
                                reverse
                            >
                                <div className="flex items-center justify-end gap-2">
                                    <span className={"text-xs"}>
                                        {message.Time}
                                    </span>
                                    <div className="h-0.5 w-0.5 bg-gray-800" />
                                    <span className={"text-xs"}>
                                        {message.Sender.name}
                                    </span>
                                </div>
                            </MessageCard>
                        ))}
                    </div>
                </div>
                <Card className={"relative h-36 w-full bg-white p-4"}>
                    <div className={"flex items-start gap-2"}>
                        <Avatar name={"John Doe"} />
                    </div>
                    <LinkButton
                        rightIcon={<SendMessageIcon />}
                        intent={"secondary"}
                        className={
                            "absolute right-2 bottom-2 rounded-lg text-sm text-white"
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
