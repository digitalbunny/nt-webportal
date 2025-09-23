import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const chatbotId = params.chatbotId;
    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get(
        `/dashboard/data-aggregates?chatbotId=${chatbotId}`,
        z.any(),
        queryParams
    );
};

export const useGetChatbotAggregates = (
    options?: QueryOptions & FetchOptionsWithoutResource
) => {
    const { chatbotId } = useParams();
    const { q, page, page_size, session_type, status, ...fetchOptions } =
        options ?? {};

    const queryParams = serializeQueryParams({
        page,
        page_size,
        q,
        session_type,
        status,
    });

    const { data, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/analysis/resources?${queryParams}`,
    });

    return { conversationList: data, isLoadingConversations: isLoading };
};
