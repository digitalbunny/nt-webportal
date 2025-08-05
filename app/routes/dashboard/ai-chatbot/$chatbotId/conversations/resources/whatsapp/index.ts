import {
    ConversationListSchema,
    type ConversationType,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/resources";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { faker } from "@faker-js/faker/locale/en";
import type { QueryOptions } from "~/types";
import { serializeQueryParams } from "r3-utils/utils";

export const sampleWhatsappConversations = (index: number) => ({
    id: index,
    lastMessage: faker.lorem.sentence(),
    lastUpdate: faker.date.recent().toISOString(),
    sessionId: `0${faker.number.int({ max: 999999999, min: 610000000 })}`,
});

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const chatbotId = params.chatbotId;

    console.log(chatbotId);
    return await apiRequest.mockList<ConversationType>(
        sampleWhatsappConversations,
        ConversationListSchema
    );
    // return await apiRequest.get<ConversationListType>(
    //     `/sessions/${chatbotId}`,
    //     ConversationListSchema
    // );
};

export type ConversationOptions = {
    status?: string;
};

export const useGetWhatsappConversationList = (
    options?: ConversationOptions & QueryOptions & FetchOptionsWithoutResource
) => {
    const { q, page, page_size, status, ...fetchOptions } = options ?? {};

    const { chatbotId } = useParams();

    const params = serializeQueryParams({
        page,
        page_size,
        q,
        status,
    });

    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/conversations/resources/whatsapp?${params}`,
    });

    return {
        isLoadingWhatsappConversations: isLoading,
        whatsappConversationList: data,
        ...rest,
    };
};
