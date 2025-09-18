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
import { TrainingStatusSchema } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/links/resources";
import { z } from "zod";

export const DocumentSchema = z.object({
    createdOn: DateTimeSchema("createdOn"),
    fileName: NoneEmptyStringSchema("fileName"),
    id: NoneEmptyStringSchema("id"),
    lastUpdate: DateTimeSchema("updatedOn"),
    status: TrainingStatusSchema,
});

export type DocumentType = z.infer<typeof DocumentSchema>;

export const DocumentListSchema = ApiListSchema(DocumentSchema);
export type DocumentListType = z.infer<typeof DocumentListSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const chatbotId = params.chatbotId;
    const parsedParams = parseSearchParams(request.url);

    return await apiRequest.get<DocumentListType>(
        `/knowledge/document/${chatbotId}`,
        DocumentListSchema,
        parsedParams
    );
};

export type DocumentOptions = {
    status?: string;
};

export const useGetDocumentList = (
    options?: DocumentOptions & QueryOptions & FetchOptionsWithoutResource
) => {
    const { q, page, page_size, status, ...fetchOptions } = options ?? {};

    const { chatbotId } = useParams();

    const params = serializeQueryParams({
        page,
        page_size,
        q,
        status,
    });

    const { data, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/training-data/documents/resources?${params}`,
    });

    return { documentList: data, isLoadingDocuments: isLoading };
};
