import React, { type FC, useState } from "react";
import BasicButton from "~/components/buttons/basic-button";
import CodeBlock from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/code-block";
import type { IntegrationsType } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources";
import { useGetChatBubbleScript } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources/chatbot-embed-bubble";

const IntegrateChatbotWidget: FC<IntegrationsType> = (integration) => {
    const [method, setMethod] = useState<"chatbubble" | "direct">("chatbubble");

    const { chatbubbleDetails } = useGetChatBubbleScript();

    return (
        <div className={"space-y-8"}>
            <div className={"flex flex-col gap-1"}>
                <h1 className={"font-medium"}>Integrate Chatbot Widget</h1>
                <p className={"text-sm font-light text-zinc-500"}>
                    You can integrate your chatbot widget in your website using
                    the following methods.
                </p>
            </div>

            <div className="flex gap-2">
                <BasicButton
                    intent={"ghost"}
                    className={`rounded-full border-gray-200 ${
                        method === "chatbubble" ? "bg-gray-100" : ""
                    }`}
                    onClick={() => setMethod("chatbubble")}
                >
                    ChatBubble
                </BasicButton>

                <BasicButton
                    intent={"ghost"}
                    className={`rounded-full border-gray-200 ${
                        method === "direct" ? "bg-gray-100" : ""
                    }`}
                    onClick={() => setMethod("direct")}
                >
                    Direct Link
                </BasicButton>
            </div>

            <div className="mt-6">
                {method === "chatbubble" && (
                    <CodeBlock
                        language="JavaScript"
                        code={chatbubbleDetails?.data ?? ""}
                    />
                )}

                {method === "direct" && (
                    <CodeBlock
                        language="typescript"
                        code={integration.directLink}
                    />
                )}
            </div>
        </div>
    );
};

export default IntegrateChatbotWidget;
