import { DateTimeSchema, PaginatedListSchema } from "~/utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import {
    NoneEmptyStringSchema,
    PositiveNumberSchema,
} from "r3-utils/zod-common";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const ConversationSchema = z.object({
    id: PositiveNumberSchema,
    lastMessage: NoneEmptyStringSchema("last message").optional(),
    lastUpdate: DateTimeSchema("lastUpdate"),
    sessionId: NoneEmptyStringSchema("sessionId"),
});

export type ConversationType = z.infer<typeof ConversationSchema>;

export const ConversationListSchema = PaginatedListSchema(ConversationSchema);
export type ConversationListType = z.infer<typeof ConversationListSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const chatbotId = params.chatbotId;
    const queryParams = parseSearchParams(request.url);

    console.log(queryParams);
    return await apiRequest.get<ConversationListType>(
        `/sessions/${chatbotId}`,
        ConversationListSchema,
        queryParams
    );
};

export type ConversationOptions = {
    session_type?: string;
    status?: "chatbubble" | "whatsapp";
} & QueryOptions;

export const useGetConversationList = (
    options?: ConversationOptions & FetchOptionsWithoutResource
) => {
    const { q, page, page_size, session_type, status, ...fetchOptions } =
        options ?? {};

    const { chatbotId } = useParams();

    const params = serializeQueryParams({
        page,
        page_size,
        q,
        session_type,
        status,
    });

    const { data, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/conversations/resources?${params}`,
    });

    return { conversationList: data, isLoadingConversations: isLoading };
};
