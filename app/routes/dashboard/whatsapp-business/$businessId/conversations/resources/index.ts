import {
    ConversationSchema,
    type ConversationType,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/resources";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { faker } from "@faker-js/faker/locale/en";
import { PaginatedListSchema } from "~/utils/zod-common";
import type { QueryOptions } from "~/types";
import { serializeQueryParams } from "r3-utils/utils";
import { z } from "zod";

export const WBConversationListSchema = PaginatedListSchema(ConversationSchema);
export type WBConversationListType = z.infer<typeof WBConversationListSchema>;

export const wbConversationListSample = (index: number) => ({
    id: index,
    lastMessage: faker.lorem.sentence(),
    lastUpdate: faker.date.recent().toISOString(),
    sessionId: faker.string.uuid(),
});

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    // const businessId = params.businessId;

    return await apiRequest.mockList<ConversationType>(
        wbConversationListSample,
        WBConversationListSchema
    );
    // return await apiRequest.get<WBConversationListType>(
    //     `/sessions/${businessId}`,
    //     WBConversationListSchema,
    //     queryParams
    // );
};

export const useGetWBConversationList = (
    options?: QueryOptions & FetchOptionsWithoutResource
) => {
    const { q, page, page_size, session_type, status, ...fetchOptions } =
        options ?? {};

    const { businessId } = useParams();

    const params = serializeQueryParams({
        page,
        page_size,
        q,
        session_type,
        status,
    });

    const { data, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/whatsapp-business/${businessId}/conversations/resources?${params}`,
    });

    return { conversationList: data, isLoadingConversations: isLoading };
};
