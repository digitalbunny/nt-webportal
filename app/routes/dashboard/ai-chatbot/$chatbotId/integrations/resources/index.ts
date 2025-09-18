import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import type { EnumLabelValueMap, EnumLabelValueType } from "~/types";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { z } from "zod";

export enum PLATFORM_STATUS {
    UNREGISTERED = 0,
    PENDING = 1,
    REGISTERED = 2,
    ACTIVE = 3,
}

const platformStatusMap: EnumLabelValueMap = {
    [PLATFORM_STATUS.UNREGISTERED]: {
        badgeType: "danger",
        label: "Un-Registered",
        value: PLATFORM_STATUS.UNREGISTERED,
    },
    [PLATFORM_STATUS.PENDING]: {
        badgeType: "warning",
        label: "Pending",
        value: PLATFORM_STATUS.PENDING,
    },
    [PLATFORM_STATUS.REGISTERED]: {
        badgeType: "info",
        label: "Registered",
        value: PLATFORM_STATUS.REGISTERED,
    },
    [PLATFORM_STATUS.ACTIVE]: {
        badgeType: "success",
        label: "Enabled",
        value: PLATFORM_STATUS.ACTIVE,
    },
};

export const ChatbotPlatformSchema = z.object({
    chatbotPhoneNumber: NoneEmptyStringSchema("contact phone"),
    contactPhone: NoneEmptyStringSchema("contactPhone"),
    description: NoneEmptyStringSchema("description"),
    logoUrl: NoneEmptyStringSchema("logoUrl").optional(),
    platformId: NoneEmptyStringSchema("id"),
    platformName: NoneEmptyStringSchema("platform"),
    status: z.coerce
        .number({ message: "status must be a number" })
        .transform((status) => platformStatusMap[status])
        .optional(),
});

export type ChatbotPlatformType = z.infer<typeof ChatbotPlatformSchema>;

export const ChatbotPlatformListSchema = z.object({
    data: z.array(ChatbotPlatformSchema),
});
export type ChatbotPlatformListType = z.infer<typeof ChatbotPlatformListSchema>;

export const integrationDetails: ChatbotPlatformListType = {
    data: [
        {
            chatbotPhoneNumber: "+255671202101",
            contactPhone: "+255671202001",
            description:
                "To access your chatbot using What’sApp Business, connect your What’sApp.",
            logoUrl:
                "https://static.vecteezy.com/system/resources/previews/018/930/748/original/whatsapp-logo-whatsapp-icon-whatsapp-transparent-free-png.png",
            platformId: "1",
            platformName: "Whatsapp",
            status: 1 as unknown as EnumLabelValueType,
        },
    ],
};

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const chatbotId = params.chatbotId;

    return await apiRequest.get<ChatbotPlatformListType>(
        `/chatbot/integrations/${chatbotId}`,
        ChatbotPlatformListSchema
    );
};

export const useGetChatbotPlatformList = (
    options?: FetchOptionsWithoutResource
) => {
    const { ...fetchOptions } = options ?? {};

    const { chatbotId } = useParams();

    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/integrations/resources`,
    });

    return {
        isLoadingPlatforms: isLoading,
        platformList: data,
        ...rest,
    };
};
