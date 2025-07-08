import { ApiListSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import type { QueryOptions } from "~/types";
import { serializeQueryParams } from "r3-utils/utils";
import { z } from "zod";

export const ChatbotSchema = z.object({
    chatbotName: NoneEmptyStringSchema("chatbotName"),
    id: NoneEmptyStringSchema("id"),
    logoUrl: z.string().optional(),
});

export type ChatbotType = z.infer<typeof ChatbotSchema>;

export const ChatbotListSchema = ApiListSchema(ChatbotSchema);
export type ChatbotListType = z.infer<typeof ChatbotListSchema>;

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    //const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<ChatbotListType>(
        `/user/chatbots/all`,
        ChatbotListSchema
    );
};

export const useGetChatbotList = (
    options?: QueryOptions & FetchOptionsWithoutResource
) => {
    const { q, page, sortBy, sortOrder, ...fetchOptions } = options || {};

    const params = serializeQueryParams({
        page,
        q,
        sortBy,
        sortOrder,
    });

    const { data, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/resources?${params}`,
    });

    return {
        chatbotList: data,
        isLoadingChatbots: isLoading,
    };
};
