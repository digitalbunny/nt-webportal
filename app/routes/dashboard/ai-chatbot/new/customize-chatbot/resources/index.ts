import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import type { ChatbotStyleDetailsType } from "~/routes/dashboard/ai-chatbot/$chatbotId/styling/resources";
import { type LoaderFunctionArgs } from "react-router";
import { parseSearchParams } from "r3-utils/utils";
import { z } from "zod";

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const { chatbotId } = parseSearchParams(request.url);

    if (!chatbotId) {
        throw new Error("Chatbot ID is required in search params");
    }

    const response = await apiRequest.get<ChatbotStyleDetailsType>(
        `/chatbot/customization/${chatbotId}`,
        //ChatbotStyleDetailsSchema,
        z.any()
    );

    return response;
};

export type ProfileOptions = FetchOptionsWithoutResource & {
    chatbotId?: string;
};

export const useGetChatbotStyleFromCustomization = (
    options?: ProfileOptions
) => {
    const { chatbotId, ...fetchOptions } = options || {};

    const { data, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/new/customize-chatbot/resources?chatbotId=${chatbotId}`,
    });

    return { chatbotStyles: data, isLoadingChatbotStyles: isLoading };
};
