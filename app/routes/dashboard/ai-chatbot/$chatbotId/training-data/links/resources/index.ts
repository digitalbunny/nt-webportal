import { ApiListSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { DateTimeSchema } from "~/utils/zod-common";
import type { QueryOptions } from "~/types";
import { serializeQueryParams } from "r3-utils/utils";
import { z } from "zod";

export const LinkSchema = z.object({
    createdOn: DateTimeSchema("createdOn"),
    domainPath: NoneEmptyStringSchema("domainPath"),
    id: NoneEmptyStringSchema("id"),
    lastUpdate: DateTimeSchema("lastUpdate"),
    status: NoneEmptyStringSchema("status"),
});

export type LinkType = z.infer<typeof LinkSchema>;

export const LinkListSchema = ApiListSchema(LinkSchema);
export type LinkListType = z.infer<typeof LinkListSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const chatbotId = params.chatbotId;

    return await apiRequest.get<LinkListType>(
        `/knowledge/websites/chatbot/${chatbotId}`,
        LinkListSchema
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
