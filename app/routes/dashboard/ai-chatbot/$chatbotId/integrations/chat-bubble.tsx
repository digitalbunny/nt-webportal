import CodeBlock from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/code-block";
import InsureData from "~/components/insure-data";
import { LoadingIntegrationCodeBlock } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/integrate-chatbot-widget";
import { useGetChatBubbleScript } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources/chatbot-embed-bubble";

const toolTip = {
    description: `Chat bubble integration adds a live chat interface to your
                website, letting visitors message your team instantly. It's
                a key tool for improving customer support.`,
    featureHeader: "How to Add It (For Developers)",
    features: [
        "Get the Code: Copy the chat bubble code snippet.",
        `Paste It: Place the code in the <head> section of your website's HTML.`,
        "Deploy: Save and publish your website.",
    ],
    title: "What is Chat Bubble Integration?",
};

const ChatBubbleIntegration = () => {
    const { chatBubbleLink, isLoadingChatBubbleLink } =
        useGetChatBubbleScript();

    return (
        <InsureData
            data={chatBubbleLink}
            loading={isLoadingChatBubbleLink}
            loadingElement={<LoadingIntegrationCodeBlock />}
        >
            <div className={"relative w-fit"}>
                <CodeBlock
                    language="JavaScript"
                    code={String(chatBubbleLink)}
                    toolTip={toolTip}
                />
            </div>
        </InsureData>
    );
};

export default ChatBubbleIntegration;
