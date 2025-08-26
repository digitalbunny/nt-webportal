import { ApiListSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const ApiTokenSchema = z.object({
    createdAt: NoneEmptyStringSchema("createdAt"),
    id: NoneEmptyStringSchema("id"),
    isActive: z.boolean(),
    name: NoneEmptyStringSchema("name"),
    updatedAt: NoneEmptyStringSchema("lastUsed"),
});

export type ApiTokenType = z.infer<typeof ApiTokenSchema>;

export const ApiTokenListSchema = ApiListSchema(ApiTokenSchema);
export type ApiTokenListType = z.infer<typeof ApiTokenListSchema>;

// --------------------------------------------------

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<ApiTokenListType>(
        `/api/api-key`,
        ApiTokenListSchema,
        queryParams
    );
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
        resource: `/dashboard/bulk-sms/api/resources?${params}`,
    });
    return { apiTokenList, isLoadingApiTokens };
};
