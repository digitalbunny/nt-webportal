import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { DateTimeSchema, PaginatedListSchema } from "~/utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { useCallback, useEffect, useRef, useState } from "react";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { z } from "zod";

export const ConversationMessageSchema = z.object({
    content: NoneEmptyStringSchema("content"),
    id: NoneEmptyStringSchema("id"),
    sender: NoneEmptyStringSchema("sender"),
    senderType: NoneEmptyStringSchema("sender type"),
    timestamp: DateTimeSchema("timestamp"),
});
export type ConversationMessageType = z.infer<typeof ConversationMessageSchema>;

export const ConversationMessageListSchema = PaginatedListSchema(
    ConversationMessageSchema
);
export type ConversationMessageListType = z.infer<
    typeof ConversationMessageListSchema
>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const conversationId = params.conversationId;
    const chatbotId = params.chatbotId;
    const parsedParams = parseSearchParams(request.url);

    return await apiRequest.get<ConversationMessageListType>(
        `/sessions/${chatbotId}/${conversationId}/messages`,
        ConversationMessageListSchema,
        parsedParams
    );
};

export type MessageOptions = FetchOptionsWithoutResource & {
    conversationId: string | undefined;
};

export const useGetMessageList = (fetchOptions?: MessageOptions) => {
    const [messages, setMessages] = useState<ConversationMessageType[]>([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const observerRef = useRef<IntersectionObserver | null>(null);
    const loadMoreRef = useRef<HTMLDivElement | null>(null);

    const { chatbotId, conversationId: sessionId } = useParams();

    const queryParams = serializeQueryParams({ page, sessionId });

    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        enabled: !!sessionId,
        resource: `/dashboard/ai-chatbot/${chatbotId}/conversations/${sessionId}/resources?${queryParams}`,
    });

    useEffect(() => {
        if (!data) return;

        setMessages((prev) => {
            const existingIds = new Set(prev.map((msg) => msg.id));
            const uniqueNewMessages = data.data.filter(
                (msg) => !existingIds.has(msg.id)
            );
            return [...prev, ...uniqueNewMessages];
        });

        setHasMore(page < data.pagination.total);
    }, [data, page]);

    useEffect(() => {
        if (!sessionId) return;
        setMessages([]);
        setPage(1);
        setHasMore(false);
    }, [sessionId]);

    const loadMore = useCallback(() => {
        if (!isLoading && hasMore) {
            setPage((prev) => prev + 1);
        }
    }, [isLoading, hasMore]);

    useEffect(() => {
        if (!loadMoreRef.current) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasMore && !isLoading) {
                    loadMore();
                }
            },
            { threshold: 0.1 }
        );

        observer.observe(loadMoreRef.current);
        observerRef.current = observer;

        return () => {
            observer.disconnect();
        };
    }, [loadMore, hasMore, isLoading]);

    return {
        hasMore,
        isLoadingMessages: isLoading,
        loadMoreRef,
        messageList: messages,
        ...rest,
    };
};
