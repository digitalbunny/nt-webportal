import ChatBubbleIntegration from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/chat-bubble";
import { cn } from "~/utils/cn";
import DirectLinkIntegration from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/direct-link";
import PageHeader from "~/components/page-header";
import { SkeletonLoader } from "~/components/loaders";
import { Tabs } from "radix-ui";

const integrationMethods = [
    { label: "ChatBubble", value: "chat-bubble" },
    { label: "Direct Link", value: "direct" },
];

const IntegrateChatbotWidget = () => {
    return (
        <div className={"h-80 space-y-8"}>
            <PageHeader
                title={"Integrate Chatbot Widget"}
                description={`You can integrate your chatbot widget in your website using
                    the following methods.`}
            />
            <Tabs.Root
                defaultValue={integrationMethods[0].value}
                className={"space-y-4"}
            >
                <Tabs.List
                    className={
                        "items-between bg-primary-800 w-fit items-start rounded-full p-1"
                    }
                >
                    {integrationMethods.map(({ label, value }) => (
                        <Tabs.Trigger
                            className={cn(
                                "text-primary-100 flex-1 cursor-pointer px-4 py-1.5 text-xs",
                                "hover:text-primary-50 rounded-full",
                                "data-[state=active]:bg-primary-50 data-[state=active]:text-primary-800"
                            )}
                            key={value}
                            value={value}
                        >
                            {label}
                        </Tabs.Trigger>
                    ))}
                </Tabs.List>
                <Tabs.Content value={integrationMethods[0].value}>
                    <ChatBubbleIntegration />
                </Tabs.Content>
                <Tabs.Content value={integrationMethods[1].value}>
                    <DirectLinkIntegration />
                </Tabs.Content>
            </Tabs.Root>
        </div>
    );
};

export default IntegrateChatbotWidget;

export const LoadingIntegrationCodeBlock = () => {
    return (
        <div className="mt-6">
            <div className={"relative w-96 rounded-2xl bg-zinc-100 p-1"}>
                <div className={"flex items-center justify-between p-2"}>
                    <SkeletonLoader className={"h-4 w-48"} />
                    <SkeletonLoader className={"size-4"} />
                </div>

                <div
                    className={
                        "flex h-36 flex-col justify-center space-y-1 rounded-b-2xl bg-white p-4"
                    }
                >
                    <SkeletonLoader className={"h-4 w-full"} />
                    <SkeletonLoader className={"h-4 w-full"} />
                    <SkeletonLoader className={"h-4 w-24"} />
                </div>
            </div>
        </div>
    );
};
