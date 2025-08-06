import PlatformCard, {
    LoadingIntegrationPlatforms,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/platform-card";
import InsureData from "~/components/insure-data";
import { useGetPlatformList } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources/platforms";

const OtherIntegrations = () => {
    const { platformList, isLoadingPlatforms } = useGetPlatformList();

    return (
        <div className={"flex flex-col space-y-8"}>
            <h1 className={"font-medium"}>Other Integrations</h1>
            <InsureData
                data={platformList?.data}
                loading={isLoadingPlatforms}
                loadingElement={<LoadingIntegrationPlatforms />}
            >
                {(platforms) => (
                    <div className={"grid grid-cols-3 gap-4"}>
                        {platforms.map((platform) => (
                            <PlatformCard key={platform.id} {...platform} />
                        ))}
                    </div>
                )}
            </InsureData>
        </div>
    );
};

export default OtherIntegrations;
