import PlatformCard, {
    LoadingIntegrationPlatforms,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/platform-card";
import Hide from "~/components/hide";
import InsureData from "~/components/insure-data";
import { useGetPlatformList } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources/platforms";

const OtherIntegrations = () => {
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
                        <h1 className={"font-medium"}>Other Integrations</h1>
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

export default OtherIntegrations;
