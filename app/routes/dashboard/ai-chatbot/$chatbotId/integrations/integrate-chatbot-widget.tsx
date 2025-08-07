import CodeBlock from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/code-block";
import InsureData from "~/components/insure-data";
import PageHeader from "~/components/page-header";
import { SkeletonLoader } from "~/components/loaders";
import { Tab } from "@headlessui/react";
import { useGetChatbotDirectLink } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources/direct-link";
import { useGetChatBubbleScript } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources/chatbot-embed-bubble";

const integrationMethods = [
    { label: "ChatBubble", value: "chat-bubble" },
    { label: "Direct Link", value: "direct" },
];

const IntegrateChatbotWidget = () => {
    const { chatBubbleLink, isLoadingChatBubbleLink } =
        useGetChatBubbleScript();
    const { chatbotDirectLink, isLoadingChatbotDirectLink } =
        useGetChatbotDirectLink();

    return (
        <div className={"space-y-8"}>
            <PageHeader
                title={"Integrate Chatbot Widget"}
                description={`You can integrate your chatbot widget in your website using
                    the following methods.`}
            />

            <Tab.Group>
                <Tab.List className={"flex gap-2"}>
                    {integrationMethods.map(({ label, value }) => (
                        <Tab
                            key={value}
                            value={value}
                            className={({ selected }) =>
                                `rounded-full border border-gray-200 px-4 py-2 text-sm ${
                                    selected ? "bg-gray-100" : ""
                                }`
                            }
                        >
                            {label}
                        </Tab>
                    ))}
                </Tab.List>
                <Tab.Panels>
                    <Tab.Panel>
                        <InsureData
                            data={chatBubbleLink}
                            loading={isLoadingChatBubbleLink}
                            loadingElement={<LoadingIntegrationCodeBlock />}
                        >
                            <CodeBlock
                                language="JavaScript"
                                code={String(chatBubbleLink)}
                            />
                        </InsureData>
                    </Tab.Panel>
                    <Tab.Panel>
                        <InsureData
                            data={chatbotDirectLink}
                            loading={isLoadingChatbotDirectLink}
                            loadingElement={<LoadingIntegrationCodeBlock />}
                        >
                            <CodeBlock
                                language="typescript"
                                code={String(chatbotDirectLink)}
                            />
                        </InsureData>
                    </Tab.Panel>
                </Tab.Panels>
            </Tab.Group>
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
