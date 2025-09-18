import Hide from "~/components/hide";
import InsureData from "~/components/insure-data";
import { IntegratedPlatformCard } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/platforms/integrated-platform";
import { LoadingIntegrationPlatforms } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/platforms/platform-card";
import PageHeader from "~/components/page-header";
import { useGetChatbotPlatformList } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources";

const ChatbotPlatforms = () => {
    const { platformList, isLoadingPlatforms } = useGetChatbotPlatformList();

    return (
        <Hide condition={!platformList?.data.length}>
            <div className={"flex flex-col space-y-8"}>
                <PageHeader
                    title={"Integrated Platforms"}
                    description={`You have integrated your chatbot widget with the following platforms.`}
                />
                <InsureData
                    data={platformList?.data}
                    loading={isLoadingPlatforms}
                    loadingElement={<LoadingIntegrationPlatforms />}
                >
                    {(platforms) => (
                        <div className={"grid grid-cols-3 gap-4"}>
                            {platforms.map((platform) => (
                                <IntegratedPlatformCard
                                    key={platform.platformId}
                                    {...platform}
                                />
                            ))}
                        </div>
                    )}
                </InsureData>
            </div>
        </Hide>
    );
};

export default ChatbotPlatforms;
