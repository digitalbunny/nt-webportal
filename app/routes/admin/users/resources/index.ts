import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import { PaginatedListSchema } from "~/utils/zod-common";
import type { QueryOptions } from "~/types";
import { UserSchema } from "~/api/auth/schemas";
import { z } from "zod";

export const UserListResponseSchema = PaginatedListSchema(UserSchema);
export type TypeUserListResponse = z.infer<typeof UserListResponseSchema>;

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<TypeUserListResponse>(
        `/users/list`,
        UserListResponseSchema,
        queryParams
    );
};

type useGetUserOptions = QueryOptions & FetchOptionsWithoutResource;

export const useGetUserList = (options?: useGetUserOptions) => {
    const { q, page, ...fetchOptions } = options ?? {};

    const params = serializeQueryParams({
        page,
        q,
    });

    const { data: users, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/admin/users/resources?${params}`,
    });
    return { isLoading, users };
};
