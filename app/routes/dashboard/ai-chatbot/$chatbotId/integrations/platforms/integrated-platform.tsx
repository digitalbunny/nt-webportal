import {
    type ChatbotPlatformType,
    PLATFORM_STATUS,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources";
import Avatar from "~/components/avatar";
import Badge from "~/components/badge";
import Card from "~/components/card";
import type { FC } from "react";
import Hide from "~/components/hide";
import { Link } from "react-router";

export const IntegratedPlatformCard: FC<ChatbotPlatformType> = ({
    platformId,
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
            <p className={"h-full text-xs font-light"}>
                We will contact you using the contact information you have
                provided, to guide you through all crucial information required
                to continue with the integration.
            </p>
            <div className={"border-t border-neutral-100 pt-2"}>
                <Hide condition={status?.value != PLATFORM_STATUS.PENDING}>
                    <p className={"text-xs font-light"}>
                        Chatbot PhoneNumber:{" "}
                        <span className={"font-medium"}>
                            {chatbotPhoneNumber}
                        </span>
                    </p>
                    <p className={"text-xs font-light"}>
                        Contact Phone:{" "}
                        <span className={"font-medium"}>{contactPhone}</span>
                    </p>
                </Hide>
                <Hide condition={status?.value != PLATFORM_STATUS.REGISTERED}>
                    <Link
                        to={`${platformId}/finalize`}
                        state={{
                            chatbotPhoneNumber,
                            contactPhone,
                        }}
                        className={
                            "bg-primary-800 mt-2 block w-fit rounded-full px-5 py-2.5 text-xs text-white"
                        }
                    >
                        Complete
                    </Link>
                </Hide>
            </div>
        </Card>
    );
};
