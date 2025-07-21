import { ApiDetailsSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { z } from "zod";

export const ChatbotSchema = z.object({
    chatbot_id: NoneEmptyStringSchema("chabotId"),
    chatbot_name: NoneEmptyStringSchema("chatbotName"),
    language: NoneEmptyStringSchema("language"),
    session_id: NoneEmptyStringSchema("sessionId"),
    user_id: NoneEmptyStringSchema("userId"),
});

export type ChatbotType = z.infer<typeof ChatbotSchema>;

export const ChatbotDetailsSchema = ApiDetailsSchema(ChatbotSchema);
export type ChatbotDetailsType = z.infer<typeof ChatbotDetailsSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const chatbotId = params.chatbotId;

    return await apiRequest.get<ChatbotDetailsType>(
        `/user/user_id/${chatbotId}`,
        ChatbotDetailsSchema
    );
};

export const useGetChatbotDetails = (options?: FetchOptionsWithoutResource) => {
    const { ...fetchOptions } = options ?? {};

    const params = useParams();
    const chatbotId = params.chatbotId;

    const { data, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/resources`,
    });

    return { chatbotDetails: data, isLoadingChatbotDetails: isLoading };
};
