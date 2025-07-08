import { GeneralErrorBoundary } from "~/components/error-boundary";
import IntegrateChatbotWidget from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/integrate-chatbot-widget";
import OtherIntegrations from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/other-integrations";
import PageHeader from "~/components/page-header";
import React from "react";

const Integrations = () => {
    return (
        <div className={"flex flex-col space-y-8 overflow-y-scroll p-8"}>
            <PageHeader title={"Integrations"} description={""} />
            <IntegrateChatbotWidget />
            <OtherIntegrations />
        </div>
    );
};

export default Integrations;
export const ErrorBoundary = () => <GeneralErrorBoundary />;
