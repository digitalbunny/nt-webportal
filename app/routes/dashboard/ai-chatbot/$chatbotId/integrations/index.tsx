import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import IntegrateChatbotWidget from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/integrate-chatbot-widget";
import IntegrationsLoading from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/integrations-loading";
import OtherIntegrations from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/other-integrations";
import { Outlet } from "react-router";
import PageHeader from "~/components/page-header";
import { useGetIntegrations } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources";

const Integrations = () => {
    const { integrationDetails, isLoadingIntegrationDetails } =
        useGetIntegrations();

    return (
        <>
            <Outlet />
            <div className={"flex flex-col space-y-4 p-8"}>
                <PageHeader title={"Integrations"} description={""} />
                <div
                    className={
                        "flex h-[82vh] flex-col space-y-8 overflow-y-scroll"
                    }
                >
                    <InsureData
                        data={integrationDetails?.data}
                        loading={isLoadingIntegrationDetails}
                        loadingElement={<IntegrationsLoading />}
                    >
                        {(integration) => (
                            <>
                                <IntegrateChatbotWidget {...integration} />
                                <OtherIntegrations {...integration} />
                            </>
                        )}
                    </InsureData>
                </div>
            </div>
        </>
    );
};

export default Integrations;
export const ErrorBoundary = () => <GeneralErrorBoundary />;
