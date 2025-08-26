import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiListSchema } from "r3-utils/zod-common";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { ContactSchema } from "~/routes/dashboard/bulk-sms/contacts/all/resources";
import type { LoaderFunctionArgs } from "react-router";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const ContactListSchema = ApiListSchema(
    ContactSchema.omit({ groups: true })
);
export type TypeContactList = z.infer<typeof ContactListSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const groupId = String(params.groupId);
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<TypeContactList>(
        `/groups/${groupId}/contacts`,
        ContactListSchema,
        queryParams
    );
};

export type GroupContactsOptions = QueryOptions &
    FetchOptionsWithoutResource & {
        contactGroupId: string;
    };

export const useGetGroupContacts = (options?: GroupContactsOptions) => {
    const { q, page, contactGroupId, page_size, ...fetchOptions } =
        options ?? {};

    const params = serializeQueryParams({
        contactGroupId,
        page,
        page_size,
        q,
    });

    const { data: contacts, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/bulk-sms/contacts/groups/${contactGroupId}/resources/group-contacts?${params}`,
    });

    return { contacts, isLoading };
};
