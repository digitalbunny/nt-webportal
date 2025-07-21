import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useSearchParams } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { ChatbotStyleDetailsType } from "~/routes/dashboard/ai-chatbot/$chatbotId/styling/resources";
import { z } from "zod";

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const url = new URL(request.url);
    const chatbotId = url.searchParams.get("chatbot_id");

    if (!chatbotId) {
        throw new Error("Chatbot ID is required in search params");
    }

    const response = await apiRequest.get<ChatbotStyleDetailsType>(
        `/chatbot/customization/${chatbotId}`,
        //ChatbotStyleDetailsSchema,
        z.any()
    );

    console.log(["=========response"], response);

    return response;
};

export type ProfileOptions = FetchOptionsWithoutResource;

export const useGetChatbotStyleFromCustomization = (
    options?: ProfileOptions
) => {
    const [searchParams] = useSearchParams();
    const chatbotId = searchParams.get("chatbot_id");

    if (!chatbotId) {
        throw new Error("chatbot_id is required in search params");
    }

    const { data, isLoading } = useFetch<typeof loader>({
        ...options,
        resource: `/dashboard/ai-chatbot/new/customize-chatbot/resources?chatbot_id=${chatbotId}`,
    });

    return { chatbotStyles: data, isLoadingChatbotStyles: isLoading };
};
