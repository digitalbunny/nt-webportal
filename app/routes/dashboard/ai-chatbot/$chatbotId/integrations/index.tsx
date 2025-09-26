import ChatbotPlatforms from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/platforms/chatbot-platforms";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import IntegrateChatbotWidget from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/integrate-chatbot-widget";
import { Outlet } from "react-router";
import PlatformIntegrations from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/platforms/platform-integrations";

const Integrations = () => {
    return (
        <>
            <Outlet />
            <div
                className={
                    "flex h-full flex-col space-y-8 overflow-y-scroll p-8"
                }
            >
                <IntegrateChatbotWidget />
                <ChatbotPlatforms />
                <PlatformIntegrations />
            </div>
        </>
    );
};

export default Integrations;
export const ErrorBoundary = () => <GeneralErrorBoundary />;
