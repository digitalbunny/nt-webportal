import { ApiListSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { DateTimeSchema } from "~/utils/zod-common";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const FailedQuerySchema = z.object({
    failureCount: z.number({ message: "failure count must be a number!" }),
    lastFailure: DateTimeSchema("last Failure count must be a valid datetime!"),
    query: NoneEmptyStringSchema("query"),
});

export type FailedQueryType = z.infer<typeof FailedQuerySchema>;

export const FailedQueryListSchema = ApiListSchema(FailedQuerySchema);
export type FailedQueryListType = z.infer<typeof FailedQueryListSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const conversationId = params.conversationId;
    const chatbotId = params.chatbotId;
    const parsedParams = parseSearchParams(request.url);

    return await apiRequest.get<FailedQueryListType>(
        `/dashboard/faiss-failures/frequent-queries/${chatbotId}/${conversationId}`,
        FailedQueryListSchema,
        parsedParams
    );
};

export type FailedQueryOptions = FetchOptionsWithoutResource &
    QueryOptions & {
        conversationId: string | undefined;
    };

export const useGetFailedQueryList = (options?: FailedQueryOptions) => {
    const { chatbotId, conversationId: sessionId } = useParams();

    const { q, page, page_size, ...fetchOptions } = options ?? {};

    const queryParams = serializeQueryParams({
        page,
        page_size,
        q,
    });

    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        enabled: !!sessionId,
        resource: `/dashboard/ai-chatbot/${chatbotId}/conversations/${sessionId}/failed-queries/resources?${queryParams}`,
    });

    return {
        failedQueriesList: data,
        isLoadingFailedQueries: isLoading,
        ...rest,
    };
};
