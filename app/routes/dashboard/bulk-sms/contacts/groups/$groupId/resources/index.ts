import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiDetailsSchema } from "r3-utils/zod-common";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { ContactGroupSchema } from "~/routes/dashboard/bulk-sms/contacts/groups/resources";
import type { LoaderFunctionArgs } from "react-router";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const GroupDetailSchema = ApiDetailsSchema(ContactGroupSchema);
export type TypeGroupDetail = z.infer<typeof GroupDetailSchema>;

// --------------------------------------------------

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const groupId = String(params.groupId);
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<TypeGroupDetail>(
        `/groups/${groupId}`,
        GroupDetailSchema,
        queryParams
    );
};

// --------------------------------------------------

export type GroupDetailOptions = QueryOptions &
    FetchOptionsWithoutResource & {
        contactGroupId: string;
    };

export const useGetGroupDetail = (options?: GroupDetailOptions) => {
    const { q, page, contactGroupId, ...fetchOptions } = options ?? {};

    const params = serializeQueryParams({
        contactGroupId,
        page,
        q,
    });

    const { data: group, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/contacts/groups/${contactGroupId}/resources?${params}`,
    });

    return { group, isLoading };
};
