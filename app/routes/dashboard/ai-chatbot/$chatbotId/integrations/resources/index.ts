import {
    ApiDetailsSchema,
    NoneEmptyStringSchema,
    PositiveNumberSchema,
} from "r3-utils/zod-common";
import type { EnumLabelValueMap, EnumLabelValueType } from "~/types";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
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

export const PlatformSchema = z.object({
    description: NoneEmptyStringSchema("description"),
    id: PositiveNumberSchema,
    logoUrl: NoneEmptyStringSchema("logoUrl").optional(),
    platform: NoneEmptyStringSchema("platform"),
    status: PositiveNumberSchema.transform(
        (status) => platformStatusMap[status]
    ),
});

export const IntegrationsSchema = z.object({
    chatBubble: NoneEmptyStringSchema("chatBubble"),
    directLink: NoneEmptyStringSchema("directLink"),
    platformIntegrations: z.array(PlatformSchema),
});

export type IntegrationsType = z.infer<typeof IntegrationsSchema>;

export const IntegrationDetailsSchema = ApiDetailsSchema(IntegrationsSchema);
export type IntegrationDetailsType = z.infer<typeof IntegrationDetailsSchema>;

const integrationDetails: IntegrationDetailsType = {
    // Removed the function wrapper
    data: {
        chatBubble: "<script> Something chatbot bubble</script>",
        directLink:
            "https://www.notify-ai-chatbot.com/chat/1212342/session_ka1nd13nsa",
        platformIntegrations: [
            {
                description:
                    "To access your chatbot using What’sApp Business, connect your What’sApp.",
                id: 1,
                logoUrl:
                    "https://static.vecteezy.com/system/resources/previews/018/930/748/original/whatsapp-logo-whatsapp-icon-whatsapp-transparent-free-png.png",
                platform: "Whatsapp",
                status: 1 as unknown as EnumLabelValueType,
            },
        ],
    },
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.mockDetails<IntegrationDetailsType>(
        integrationDetails,
        IntegrationDetailsSchema
    );
};

export const useGetIntegrations = (options?: FetchOptionsWithoutResource) => {
    const { ...fetchOptions } = options ?? {};

    const chatbotId = useParams();

    const { data, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/integrations/resources`,
    });

    return { integrationDetails: data, isLoadingIntegrationDetails: isLoading };
};
