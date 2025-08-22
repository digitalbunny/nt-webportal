import { ApiDetailsSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { z } from "zod";

export const ChatBubbleSchema = ApiDetailsSchema(
    NoneEmptyStringSchema("chat bubble embed")
);
export type ChatBubbleType = z.infer<typeof ChatBubbleSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);

    const chatbotId = params.chatbotId;

    return await apiRequest.get<ChatBubbleType>(
        `/chatbot/integrations/${chatbotId}/embed`,
        ChatBubbleSchema
    );
};

export const useGetChatBubbleScript = (
    options?: FetchOptionsWithoutResource
) => {
    const { ...fetchOptions } = options ?? {};

    const params = useParams();
    const chatbotId = params.chatbotId;

    const { data, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/integrations/resources/chatbot-embed-bubble`,
    });

    return { chatBubbleLink: data?.data, isLoadingChatBubbleLink: isLoading };
};
