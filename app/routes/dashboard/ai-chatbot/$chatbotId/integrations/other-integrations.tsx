import Avatar from "~/components/avatar";
import Card from "~/components/card";
import type { FC } from "react";
import type { IntegrationsType } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources";
import LinkButton from "~/components/buttons/link-button";

const OtherIntegrations: FC<IntegrationsType> = (integration) => {
    return (
        <div className={"flex flex-col space-y-8"}>
            <h1 className={"font-medium"}>Other Integrations</h1>
            <div className={"grid grid-cols-3 gap-4"}>
                {integration.platformIntegrations.map((platform) => (
                    <Card
                        key={platform.id}
                        className={
                            "flex flex-col justify-around space-y-2 rounded-lg p-4"
                        }
                    >
                        <Avatar
                            url={platform.logoUrl}
                            name={platform.platform}
                            size={48}
                            avatarClassName="size-full rounded-full"
                        />
                        <h1 className={"text-lg font-semibold"}>
                            {platform.platform}
                        </h1>
                        <p className={"text-xs font-light"}>
                            {platform.description}
                        </p>
                        <div className={"mt-4 border-t border-gray-200 pt-4"}>
                            <LinkButton
                                intent={"secondary"}
                                href={platform.id == 1 ? "whatsapp" : ""}
                                className={
                                    "bg-secondary-500 w-28 border-none text-black"
                                }
                            >
                                Enable
                            </LinkButton>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default OtherIntegrations;
