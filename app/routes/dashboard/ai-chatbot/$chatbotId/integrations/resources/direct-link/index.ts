import { ApiDetailsSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { z } from "zod";

export const ChatbotDirectLinkSchema = ApiDetailsSchema(
    NoneEmptyStringSchema("chatbot direct link")
);
export type ChatBubbleType = z.infer<typeof ChatbotDirectLinkSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);

    const chatbotId = params.chatbotId;

    return await apiRequest.get<ChatBubbleType>(
        `/chatbot/integrations/${chatbotId}/link`,
        ChatbotDirectLinkSchema
    );
};

export const useGetChatbotDirectLink = (
    options?: FetchOptionsWithoutResource
) => {
    const { ...fetchOptions } = options ?? {};

    const params = useParams();
    const chatbotId = params.chatbotId;

    const { data, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/integrations/resources/direct-link`,
    });

    return {
        chatbotDirectLink: data?.data,
        isLoadingChatbotDirectLink: isLoading,
    };
};
