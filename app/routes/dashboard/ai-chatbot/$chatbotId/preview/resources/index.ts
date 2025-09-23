import {
    ApiRequest,
    HttpClientType,
    TokenRequirement,
} from "~/utils/api-request/api-request.server";
import { DateTimeSchema, PaginatedListSchema } from "~/utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { useCallback, useEffect, useRef, useState } from "react";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { z } from "zod";

const MessageSchema = z.object({
    content: NoneEmptyStringSchema("content"),
    id: NoneEmptyStringSchema("id"),
    sender: NoneEmptyStringSchema("sender"),
    senderType: NoneEmptyStringSchema("sender type"),
    timestamp: DateTimeSchema("timestamp"),
});
export type MessageType = z.infer<typeof MessageSchema>;

export const MessageListSchema = PaginatedListSchema(MessageSchema);
export type MessageListType = z.infer<typeof MessageListSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(
        request,
        HttpClientType.AI,
        TokenRequirement.NOT_REQUIRED
    );
    const chatbotId = params.chatbotId;
    const parsedParams = parseSearchParams(request.url);
    const { sessionId } = parsedParams;

    if (!sessionId) return;

    return await apiRequest.get<MessageListType>(
        `/sessions/${chatbotId}/${sessionId}/messages`,
        MessageListSchema,
        parsedParams
    );
};

export const useGetPreviewMessageList = (
    sessionId?: string,
    fetchOptions: FetchOptionsWithoutResource = {}
) => {
    const { chatbotId } = useParams();
    const [messages, setMessages] = useState<MessageType[]>([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const observerRef = useRef<IntersectionObserver | null>(null);
    const loadMoreRef = useRef<HTMLDivElement | null>(null);

    const queryParams = serializeQueryParams({ page, sessionId });

    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        enabled: !!sessionId,
        resource: `/dashboard/ai-chatbot/${chatbotId}/preview/resources?${queryParams}`,
        shouldCache: false,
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

    if (!sessionId) {
        return {
            hasMore: false,
            isLoadingMessages: false,
            loadMoreRef: { current: null },
            messageList: [],
            ...rest,
        };
    }

    return {
        hasMore,
        isLoadingMessages: isLoading,
        loadMoreRef,
        messageList: messages,
        ...rest,
    };
};
