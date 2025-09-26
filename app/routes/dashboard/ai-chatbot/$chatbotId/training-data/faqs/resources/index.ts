import { ApiListSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { DateTimeSchema } from "~/utils/zod-common";
import type { QueryOptions } from "~/types";
import { serializeQueryParams } from "r3-utils/utils";
import { z } from "zod";

export const FAQSchema = z.object({
    answer: NoneEmptyStringSchema("answer"),
    createdAt: DateTimeSchema("createdAt"),
    id: NoneEmptyStringSchema("id"),
    question: NoneEmptyStringSchema("question"),
});

export type FAQType = z.infer<typeof FAQSchema>;

export const FAQListSchema = ApiListSchema(FAQSchema);
export type FAQListType = z.infer<typeof FAQListSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const chatbotId = params.chatbotId;

    //const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<FAQListType>(
        `/faqs/${chatbotId}`,
        FAQListSchema
    );
};

export const useGetFAQList = (
    options?: QueryOptions & FetchOptionsWithoutResource
) => {
    const { q, page, sortBy, sortOrder, ...fetchOptions } = options || {};

    const { chatbotId } = useParams();

    const params = serializeQueryParams({
        page,
        q,
        sortBy,
        sortOrder,
    });

    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/training-data/faqs/resources?${params}`,
    });

    return {
        faqList: data,
        isLoadingFAQs: isLoading,
        ...rest,
    };
};
