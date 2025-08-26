import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { ApiDetailsSchema } from "r3-utils/zod-common";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { ContactGroupSchema } from "~/routes/dashboard/bulk-sms/contacts/groups/resources";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const GroupDetailSchema = ApiDetailsSchema(ContactGroupSchema);
export type TypeGroupDetail = z.infer<typeof GroupDetailSchema>;

// --------------------------------------------------

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const groupId = String(params.groupId);
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.get<TypeGroupDetail>(
        `/groups/${groupId}`,
        GroupDetailSchema
    );
};

// --------------------------------------------------

export type GroupDetailOptions = QueryOptions & FetchOptionsWithoutResource;

export const useGetGroupDetail = (options?: GroupDetailOptions) => {
    const { ...fetchOptions } = options ?? {};

    const { groupId } = useParams();

    const { data: group, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/bulk-sms/contacts/groups/${groupId}/resources`,
    });

    return { group, isLoading };
};
