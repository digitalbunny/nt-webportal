import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { DateTimeSchema, PaginatedListSchema } from "~/utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import {
    NoneEmptyStringSchema,
    PositiveNumberSchema,
} from "r3-utils/zod-common";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const ConversationSchema = z.object({
    id: PositiveNumberSchema,
    lastMessage: NoneEmptyStringSchema("last message").optional(),
    lastUpdate: DateTimeSchema("lastUpdate"),
    sessionId: NoneEmptyStringSchema("sessionId"),
    title: NoneEmptyStringSchema("title").optional(),
});

export type ConversationType = z.infer<typeof ConversationSchema>;

export const ConversationListSchema = PaginatedListSchema(ConversationSchema);
export type ConversationListType = z.infer<typeof ConversationListSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const chatbotId = params.chatbotId;
    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<ConversationListType>(
        `/sessions/${chatbotId}`,
        ConversationListSchema,
        queryParams
    );
};

export type ConversationOptions = {
    session_type?: "chatbubble" | "whatsapp";
    status?: string;
} & QueryOptions;

export const useGetConversationList = (
    options?: ConversationOptions & FetchOptionsWithoutResource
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
        resource: `/dashboard/ai-chatbot/${chatbotId}/conversations/resources?${queryParams}`,
    });

    return { conversationList: data, isLoadingConversations: isLoading };
};
