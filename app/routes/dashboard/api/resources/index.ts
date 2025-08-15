import { ApiListSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import type { QueryOptions } from "~/types";
import { serializeQueryParams } from "r3-utils/utils";
import { z } from "zod";

export const ApiTokenSchema = z.object({
    createdAt: NoneEmptyStringSchema("createdAt"),
    createdBy: NoneEmptyStringSchema("createdBy"),
    id: NoneEmptyStringSchema("id"),
    lastUsed: NoneEmptyStringSchema("lastUsed"),
    name: NoneEmptyStringSchema("name"),
});

export type ApiTokenType = z.infer<typeof ApiTokenSchema>;

export const ApiTokenListSchema = ApiListSchema(ApiTokenSchema);
export type ApiTokenListType = z.infer<typeof ApiTokenListSchema>;

// --------------------------------------------------

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const response = await apiRequest.get<ApiTokenListType>(
        `/api/api-key`,
        //ApiTokenListSchema
        z.any()
    );

    console.dir(response, { depth: null });
    return response;
};

// --------------------------------------------------

type useGetApiTokenOptions = QueryOptions & FetchOptionsWithoutResource;

export const useGetApiKeys = (options?: useGetApiTokenOptions) => {
    const { q, page, ...fetchOptions } = options ?? {};

    const params = serializeQueryParams({
        page,
        q,
    });

    const { data: apiTokenList, isLoading: isLoadingApiTokens } = useFetch<
        typeof loader
    >({
        ...fetchOptions,
        resource: `/dashboard/api/resources?${params}`,
    });
    return { apiTokenList, isLoadingApiTokens };
};
