import { ApiDetailsSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { z } from "zod";

export const ChatbubbleSchema = ApiDetailsSchema(
    NoneEmptyStringSchema("chat bubble embed")
);
export type ChatbubbleType = z.infer<typeof ChatbubbleSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const chatbotId = params.chatbotId;

    return await apiRequest.get<ChatbubbleType>(
        `/chatbot/integrations/${chatbotId}/embed`,
        ChatbubbleSchema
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

    return { chatbubbleDetails: data, isLoadingChatbubbleDetails: isLoading };
};
