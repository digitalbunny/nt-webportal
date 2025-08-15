import ChatbotIntegrations from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/chatbot-integrations";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import IntegrateChatbotWidget from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/integrate-chatbot-widget";
import OtherIntegrations from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/other-integrations";
import { Outlet } from "react-router";

const Integrations = () => {
    return (
        <>
            <Outlet />
            <div
                className={
                    "flex h-[82vh] flex-col space-y-8 overflow-y-scroll p-8"
                }
            >
                <IntegrateChatbotWidget />
                <ChatbotIntegrations />
                <OtherIntegrations />
            </div>
        </>
    );
};

export default Integrations;
export const ErrorBoundary = () => <GeneralErrorBoundary />;
