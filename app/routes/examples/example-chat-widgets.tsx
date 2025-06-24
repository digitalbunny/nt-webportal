import ChatBubbleCard from "~/components/cards/chat-bubble-card";
import ChatSupportCard from "~/components/cards/chat-support-card";
import { HeadsetIcon } from "~/components/icons";

const ExampleChatWidgets = () => {
    return (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-4">
            <ChatSupportCard
                title="Chart with support"
                icon={<HeadsetIcon className="size-7" />}
                className="mx-4"
            >
                <img
                    src="/images/agent.png"
                    alt="notify-africa-agent"
                    className="h-auto w-24"
                />
            </ChatSupportCard>

            <div className="relative rounded-lg border border-gray-200">
                <ChatBubbleCard className="absolute right-10 bottom-10" />
            </div>
        </div>
    );
};

export default ExampleChatWidgets;
