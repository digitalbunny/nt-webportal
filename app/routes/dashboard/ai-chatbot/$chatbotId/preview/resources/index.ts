import {
    ApiRequest,
    HttpClientType,
    TokenRequirement,
} from "~/utils/api-request/api-request.server";
import { DateTimeSchema, PaginatedListSchema } from "~/utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { parseSearchParams } from "r3-utils/utils";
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
    const { sessionId } = parseSearchParams(request.url);

    return await apiRequest.get<MessageListType>(
        `/sessions/${chatbotId}/${sessionId}/messages`,
        MessageListSchema
    );
};

export const useGetPreviewMessageList = (
    sessionId?: string,
    fetchOptions?: FetchOptionsWithoutResource
) => {
    if (!sessionId) return;

    const { chatbotId } = useParams();

    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        enabled: !!sessionId,
        resource: `/dashboard/ai-chatbot/${chatbotId}/preview/resources?sessionId=${sessionId}`,
        shouldCache: false,
    });

    return {
        isLoadingMessages: isLoading,
        messageList: data,
        ...rest,
    };
};
