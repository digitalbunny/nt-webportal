import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { DateTimeSchema, PaginatedListSchema } from "~/utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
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

    return await apiRequest.get<ConversationMessageListType>(
        `/sessions/${chatbotId}/${conversationId}/messages`,
        ConversationMessageListSchema
    );
};

export type MessageOptions = FetchOptionsWithoutResource & {
    conversationId: string | undefined;
};

export const useGetMessageList = (options?: MessageOptions) => {
    const { conversationId, ...fetchOptions } = options ?? {};

    const { chatbotId } = useParams();

    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/conversations/${conversationId}/resources`,
    });

    return {
        isLoadingMessages: isLoading,
        messageList: data,
        ...rest,
    };
};
