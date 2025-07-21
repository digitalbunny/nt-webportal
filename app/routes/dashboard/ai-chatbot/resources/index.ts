import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { ListSchema } from "~/utils/zod-common";
import type { LoaderFunctionArgs } from "react-router";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { QueryOptions } from "~/types";
import { serializeQueryParams } from "r3-utils/utils";
import { z } from "zod";

export const ChatbotSchema = z.object({
    chatbotId: NoneEmptyStringSchema("chabotId"),
    chatbotName: NoneEmptyStringSchema("chatbotName"),
    logoUrl: z.string().optional(),
});

export type ChatbotType = z.infer<typeof ChatbotSchema>;

export const ChatbotListSchema = ListSchema(ChatbotSchema);
export type ChatbotListType = z.infer<typeof ChatbotListSchema>;

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const response = await apiRequest.get<ChatbotListType>(
        `/user/chatbots/all`,
        ChatbotListSchema
    );

    console.log(response);

    return response;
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
