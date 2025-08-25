import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { z } from "zod";

export const PlatformSchema = z.object({
    description: NoneEmptyStringSchema("description"),
    id: NoneEmptyStringSchema("id"),
    logoUrl: NoneEmptyStringSchema("logoUrl").optional(),
    name: NoneEmptyStringSchema("platform"),
});

export type PlatformTpe = z.infer<typeof PlatformSchema>;

export const PlatformListSchema = z.object({
    data: z.array(PlatformSchema),
});
export type PlatformListType = z.infer<typeof PlatformListSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const chatbotId = params.chatbotId;

    return await apiRequest.get<PlatformListType>(
        `/chatbot/platforms/${chatbotId}`,
        PlatformListSchema
    );
};

export const useGetPlatformList = (options?: FetchOptionsWithoutResource) => {
    const { ...fetchOptions } = options ?? {};

    const { chatbotId } = useParams();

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
