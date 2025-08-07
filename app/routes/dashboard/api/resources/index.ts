import { ApiDetailsSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import type { QueryOptions } from "~/types";
import { serializeQueryParams } from "r3-utils/utils";
import { z } from "zod";

export const ApiTokenSchema = z.object({
    createdAt: NoneEmptyStringSchema("createdAt"),
    createdBy: NoneEmptyStringSchema("createdBy"),
    id: z.coerce.number(),
    lastUsed: NoneEmptyStringSchema("lastUsed"),
    name: NoneEmptyStringSchema("name"),
});

export type ApiTokenType = z.infer<typeof ApiTokenSchema>;

export const ApiTokenListSchema = ApiDetailsSchema(ApiTokenSchema);
export type ApiTokenListType = z.infer<typeof ApiTokenListSchema>;

// --------------------------------------------------

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.get<ApiTokenListType>(
        `/smses/history/records/`,
        ApiTokenListSchema
    );
};

// --------------------------------------------------

type useGetApiTokenOptions = QueryOptions & FetchOptionsWithoutResource;

export const useGetSmsHistory = (options?: useGetApiTokenOptions) => {
    const { q, page, ...fetchOptions } = options ?? {};

    const params = serializeQueryParams({
        page,
        q,
    });

    const { data: apiTokenList, isLoading: isLoadingApiTokens } = useFetch<
        typeof loader
    >({
        ...fetchOptions,
        resource: `/dashboard/history/resources?${params}`,
    });
    return { apiTokenList, isLoadingApiTokens };
};
