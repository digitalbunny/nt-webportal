import { DateTimeSchema, PaginatedListSchema } from "~/utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { z } from "zod";

const MessageSchema = z.object({
    content: NoneEmptyStringSchema("content"),
    id: NoneEmptyStringSchema("id"),
    sender: NoneEmptyStringSchema("sender"),
    sender_type: NoneEmptyStringSchema("sender_type"),
    timestamp: DateTimeSchema("timestamp"),
});
export type MessageType = z.infer<typeof MessageSchema>;

export const MessageListSchema = PaginatedListSchema(MessageSchema);
export type MessageListType = z.infer<typeof MessageListSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const conversationId = params.conversationId;
    const chatbotId = params.chatbotId;

    return await apiRequest.get<MessageListType>(
        `/sessions/${chatbotId}/${conversationId}/messages`,
        MessageListSchema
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
