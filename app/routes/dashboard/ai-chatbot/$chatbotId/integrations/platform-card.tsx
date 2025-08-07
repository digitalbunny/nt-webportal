import Avatar from "~/components/avatar";
import Badge from "~/components/badge";
import Card from "~/components/card";
import type { ChatbotPlatformType } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources";
import { type FC } from "react";
import LinkButton from "~/components/buttons/link-button";
import { SkeletonLoader } from "~/components/loaders";

const PlatformCard: FC<
    Omit<ChatbotPlatformType, "contactPhone" | "phoneNumber">
> = ({ description, id, logoUrl, name, status }) => {
    return (
        <Card
            className={"flex flex-col justify-around space-y-2 rounded-lg p-4"}
        >
            <div className={"items-between"}>
                <Avatar
                    url={logoUrl}
                    name={name}
                    size={48}
                    avatarClassName="size-full rounded-full"
                />
                {status && (
                    <Badge intent={status.badgeType}>{status.label}</Badge>
                )}
            </div>
            <h1 className={"text-lg font-semibold"}>{name}</h1>
            <p className={"text-xs font-light"}>{description}</p>
            <div className={"mt-4 border-t border-gray-200 pt-4"}>
                <LinkButton
                    intent={"secondary"}
                    href={String(id)}
                    className={"bg-secondary-500 w-28 border-none text-black"}
                >
                    Enable
                </LinkButton>
            </div>
        </Card>
    );
};

export default PlatformCard;

export const LoadingIntegrationPlatforms = () => {
    return (
        <div className={"grid grid-cols-3 gap-4"}>
            {Array.from({ length: 2 }).map((_, index) => (
                <Card
                    key={index}
                    className={
                        "flex flex-col justify-around space-y-2 rounded-lg p-4"
                    }
                >
                    <SkeletonLoader className={"size-10 rounded-full"} />
                    <SkeletonLoader className={"h-6 w-32"} />
                    <SkeletonLoader className={"h-4 w-full"} />
                    <div className={"mt-4 border-t border-gray-200 pt-4"}>
                        <SkeletonLoader className={"h-8 w-24 rounded-full"} />
                    </div>
                </Card>
            ))}
        </div>
    );
};
