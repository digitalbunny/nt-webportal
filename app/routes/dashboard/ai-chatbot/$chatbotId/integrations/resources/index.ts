import type { EnumLabelValueMap, EnumLabelValueType } from "~/types";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import {
    NoneEmptyStringSchema,
    PositiveNumberSchema,
} from "r3-utils/zod-common";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { z } from "zod";

export enum PLATFORM_STATUS {
    PENDING = 1,
    ACTIVE = 2,
}

const platformStatusMap: EnumLabelValueMap = {
    [PLATFORM_STATUS.PENDING]: {
        badgeType: "warning",
        label: "Pending",
        value: PLATFORM_STATUS.PENDING,
    },
    [PLATFORM_STATUS.ACTIVE]: {
        badgeType: "success",
        label: "Enabled",
        value: PLATFORM_STATUS.ACTIVE,
    },
};

export const ChatbotPlatformSchema = z.object({
    contactPhone: NoneEmptyStringSchema("contactPhone"),
    description: NoneEmptyStringSchema("description"),
    id: NoneEmptyStringSchema("id"),
    logoUrl: NoneEmptyStringSchema("logoUrl").optional(),
    name: NoneEmptyStringSchema("platform"),
    phoneNumber: NoneEmptyStringSchema("contact phone"),
    status: PositiveNumberSchema.transform(
        (status) => platformStatusMap[status]
    ).optional(),
});

export type ChatbotPlatformType = z.infer<typeof ChatbotPlatformSchema>;

export const ChatbotPlatformListSchema = z.object({
    data: z.array(ChatbotPlatformSchema),
});
export type ChatbotPlatformListType = z.infer<typeof ChatbotPlatformListSchema>;

export const integrationDetails: ChatbotPlatformListType = {
    data: [
        {
            contactPhone: "+255671202001",
            description:
                "To access your chatbot using What’sApp Business, connect your What’sApp.",
            id: "1",
            logoUrl:
                "https://static.vecteezy.com/system/resources/previews/018/930/748/original/whatsapp-logo-whatsapp-icon-whatsapp-transparent-free-png.png",
            name: "Whatsapp",
            phoneNumber: "+255671202101",
            status: 1 as unknown as EnumLabelValueType,
        },
    ],
};

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const chatbotId = params.chatbotId;

    return await apiRequest.get<ChatbotPlatformListType>(
        `/chatbot/integrations/${chatbotId}`,
        ChatbotPlatformListSchema
    );
    // return await apiRequest.mockDetails<PlatformListType>(
    //     integrationDetails,
    //     PlatformListSchema
    // );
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
