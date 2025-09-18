import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { ApiDetailsSchema } from "r3-utils/zod-common";
import { PlatformSchema } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources/platforms";
import { z } from "zod";

export const ChatbotPlatformDetailsSchema = ApiDetailsSchema(
    PlatformSchema.extend({
        available: z
            .boolean({ message: "available must be a boolean" })
            .optional(),
    })
);
export type ChatbotPlatformDetailsType = z.infer<
    typeof ChatbotPlatformDetailsSchema
>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const platformId = params.platformId;

    return await apiRequest.get<ChatbotPlatformDetailsType>(
        `/chatbot/platform/${platformId}`,
        ChatbotPlatformDetailsSchema
    );
};

export const useGetChatbotPlatformDetails = (
    options?: FetchOptionsWithoutResource
) => {
    const { ...fetchOptions } = options ?? {};

    const { chatbotId, platformId } = useParams();

    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/integrations/${platformId}/resources`,
    });

    return {
        isLoadingPlatform: isLoading,
        platformDetails: data,
        ...rest,
    };
};
