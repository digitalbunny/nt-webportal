import { ApiListSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { TrainingStatusEnum, TrainingStatusMap } from "~/constants";
import { DateTimeSchema } from "~/utils/zod-common";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const TrainingStatusSchema = z
    .nativeEnum(TrainingStatusEnum)
    .transform((status) => TrainingStatusMap[status]);

export const LinkSchema = z.object({
    createdOn: DateTimeSchema("createdOn"),
    domainPath: NoneEmptyStringSchema("domainPath"),
    id: NoneEmptyStringSchema("id"),
    lastUpdate: DateTimeSchema("lastUpdate"),
    status: TrainingStatusSchema,
});

export type LinkType = z.infer<typeof LinkSchema>;

export const LinkListSchema = ApiListSchema(LinkSchema);
export type LinkListType = z.infer<typeof LinkListSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);

    const chatbotId = params.chatbotId;
    const parsedParams = parseSearchParams(request.url);

    return await apiRequest.get<LinkListType>(
        `/knowledge/website/${chatbotId}`,
        LinkListSchema,
        parsedParams
    );
};

export type LinkOptions = {
    status?: string;
};

export const useGetLinkList = (
    options?: LinkOptions & QueryOptions & FetchOptionsWithoutResource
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
        resource: `/dashboard/ai-chatbot/${chatbotId}/training-data/links/resources?${params}`,
    });

    return { isLoadingLinks: isLoading, linkList: data };
};
