import PlatformCard, {
    LoadingIntegrationPlatforms,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/platforms/platform-card";
import Hide from "~/components/hide";
import InsureData from "~/components/insure-data";
import PageHeader from "~/components/page-header";
import { useGetPlatformList } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources/platforms";

const PlatformIntegrations = () => {
    const { platformList, isLoadingPlatforms } = useGetPlatformList();

    return (
        <InsureData
            data={platformList?.data}
            loading={isLoadingPlatforms}
            loadingElement={<LoadingIntegrationPlatforms />}
        >
            {(platforms) => (
                <Hide condition={!platforms.length}>
                    <div className={"flex flex-col space-y-4"}>
                        <PageHeader
                            title={"Platform Integrations"}
                            description={`You can integrate your chatbot widget with the following platforms.`}
                        />
                        <div className={"grid grid-cols-3 gap-4"}>
                            {platforms.map((platform) => (
                                <PlatformCard key={platform.id} {...platform} />
                            ))}
                        </div>
                    </div>
                </Hide>
            )}
        </InsureData>
    );
};

export default PlatformIntegrations;
