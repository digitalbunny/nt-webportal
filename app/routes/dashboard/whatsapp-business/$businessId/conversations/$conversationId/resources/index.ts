import {
    ConversationMessageListSchema,
    type ConversationMessageType,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/resources";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { faker } from "@faker-js/faker/locale/en";

export const sampleMessageList = (index: number) => ({
    content: faker.lorem.paragraph(),
    id: String(index),
    sender: faker.internet.username(),
    sender_type: faker.number.int() % 2 == 0 ? "assistant" : "user",
    timestamp: faker.date.recent().toISOString(),
});

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    // const conversationId = params.conversationId;
    // const businessId = params.businessId;

    return await apiRequest.mockList<ConversationMessageType>(
        sampleMessageList,
        ConversationMessageListSchema
    );
    // return await apiRequest.get<ConversationMessageListType>(
    //     `/sessions/${businessId}/${conversationId}/messages`,
    //     ConversationMessageListSchema
    // );
};

export const useGetWBMessageList = (
    fetchOptions?: FetchOptionsWithoutResource
) => {
    const { businessId, conversationId } = useParams();

    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/whatsapp-business/${businessId}/conversations/${conversationId}/resources`,
    });

    return {
        isLoadingMessages: isLoading,
        messageList: data,
        ...rest,
    };
};
