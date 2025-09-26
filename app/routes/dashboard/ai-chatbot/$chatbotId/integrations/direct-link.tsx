import CodeBlock from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/code-block";
import InsureData from "~/components/insure-data";
import { LoadingIntegrationCodeBlock } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/integrate-chatbot-widget";
import { useGetChatbotDirectLink } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources/direct-link";

const toolTip = {
    description: `Direct link integration is the simplest way to get your customers chatting with you. 
    It provides a unique URL that opens a browser tab with your chat interface. 
    It’s perfect for adding to emails, social media profiles, or any other online location. 
    It's a great option for everyone, not just developers.`,
    featureHeader: "How to Use the Direct Link",
    features: [
        `Copy It: Click the "Copy" button to save the unique URL.`,
        "Share It: Paste this link wherever you want your customers to find you—on your social media bio, in a newsletter, or even as a QR code.",
        "Use It: This method doesn't involve your website's code, just paste it to a browser to use.",
    ],
    title: "What is Direct Link Integration?",
};

const DirectLinkIntegration = () => {
    const { chatbotDirectLink, isLoadingChatbotDirectLink } =
        useGetChatbotDirectLink();

    return (
        <InsureData
            data={chatbotDirectLink}
            loading={isLoadingChatbotDirectLink}
            loadingElement={<LoadingIntegrationCodeBlock />}
        >
            <div className={"relative w-fit"}>
                <CodeBlock
                    language="typescript"
                    code={String(chatbotDirectLink)}
                    toolTip={toolTip}
                />
            </div>
        </InsureData>
    );
};

export default DirectLinkIntegration;
