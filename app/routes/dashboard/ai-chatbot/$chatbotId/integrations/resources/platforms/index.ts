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

export const PlatformSchema = z.object({
    description: NoneEmptyStringSchema("description"),
    id: NoneEmptyStringSchema("id"),
    logoUrl: NoneEmptyStringSchema("logoUrl").optional(),
    name: NoneEmptyStringSchema("platform"),
    status: PositiveNumberSchema.transform(
        (status) => platformStatusMap[status]
    ).optional(),
});

export type PlatformTpe = z.infer<typeof PlatformSchema>;

export const PlatformListSchema = z.object({
    data: z.array(PlatformSchema),
});
export type PlatformListType = z.infer<typeof PlatformListSchema>;

export const integrationDetails: PlatformListType = {
    data: [
        {
            description:
                "To access your chatbot using What’sApp Business, connect your What’sApp.",
            id: "1",
            logoUrl:
                "https://static.vecteezy.com/system/resources/previews/018/930/748/original/whatsapp-logo-whatsapp-icon-whatsapp-transparent-free-png.png",
            name: "Whatsapp",
            status: 1 as unknown as EnumLabelValueType,
        },
    ],
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.get<PlatformListType>(
        "/chatbot/platforms",
        PlatformListSchema
    );
    // return await apiRequest.mockDetails<PlatformListType>(
    //     integrationDetails,
    //     PlatformListSchema
    // );
};

export const useGetPlatformList = (options?: FetchOptionsWithoutResource) => {
    const { ...fetchOptions } = options ?? {};

    const chatbotId = useParams();

    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/integrations/resources/platforms`,
    });

    return {
        isLoadingPlatforms: isLoading,
        platformList: data,
        ...rest,
    };
};
