import {
    type ChatbotPlatformType,
    useGetChatbotPlatformList,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources";
import Avatar from "~/components/avatar";
import Badge from "~/components/badge";
import Card from "~/components/card";
import type { FC } from "react";
import Hide from "~/components/hide";
import InsureData from "~/components/insure-data";
import { LoadingIntegrationPlatforms } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/platform-card";

const ChatbotIntegrations = () => {
    const { platformList, isLoadingPlatforms } = useGetChatbotPlatformList();

    return (
        <Hide condition={!platformList?.data.length}>
            <div className={"flex flex-col space-y-8"}>
                <h1 className={"font-medium"}>{"Chatbot's Integrations"}</h1>
                <InsureData
                    data={platformList?.data}
                    loading={isLoadingPlatforms}
                    loadingElement={<LoadingIntegrationPlatforms />}
                >
                    {(platforms) => (
                        <div className={"grid grid-cols-3 gap-4"}>
                            {platforms.map((platform) => (
                                <IntegrationPlatformCard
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

export default ChatbotIntegrations;

export const IntegrationPlatformCard: FC<ChatbotPlatformType> = ({
    description,
    logoUrl,
    platformName,
    status,
    chatbotPhoneNumber,
    contactPhone,
}) => {
    return (
        <Card
            className={"flex flex-col justify-around space-y-2 rounded-lg p-4"}
        >
            <div className={"items-between"}>
                <Avatar
                    size={48}
                    url={logoUrl}
                    name={platformName}
                    avatarClassName="size-full rounded-full"
                />
                <Badge intent={status?.badgeType || "primary"}>
                    {status?.label}
                </Badge>
            </div>
            <h1 className={"text-lg font-semibold"}>{platformName}</h1>
            <p className={"text-xs font-light"}>{description}</p>
            <div className={"border-t border-neutral-100 pt-2"}>
                <p className={"text-xs font-light"}>
                    Chatbot PhoneNumber:{" "}
                    <span className={"font-medium"}>{chatbotPhoneNumber}</span>
                </p>
                <p className={"text-xs font-light"}>
                    Contact Phone:{" "}
                    <span className={"font-medium"}>{contactPhone}</span>
                </p>
            </div>
        </Card>
    );
};
