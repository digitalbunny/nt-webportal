import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { PaginatedListSchema, TimestampSchema } from "~/utils/zod-common";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const ContactOwner = z.object({
    email: NoneEmptyStringSchema("email").email(),
    first_name: NoneEmptyStringSchema("first name"),
    gender: NoneEmptyStringSchema("gender"),
    id: z.coerce.number({ message: "id must be a number" }),
    last_name: NoneEmptyStringSchema("last name"),
});

export const ContactGroupSchema = TimestampSchema.extend({
    contacts_count: z.coerce.number({
        message: "contacts count must be a number",
    }),
    description: NoneEmptyStringSchema("description"),
    id: z.coerce.number({ message: "id must be a number" }),
    name: NoneEmptyStringSchema("name"),
    user: ContactOwner,
});

export type TypeContactGroup = z.infer<typeof ContactGroupSchema>;

export const ContactGroupListSchema = PaginatedListSchema(ContactGroupSchema);
export type TypeContactGroupList = z.infer<typeof ContactGroupListSchema>;

// --------------------------------------------------

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<TypeContactGroupList>(
        "/groups/list",
        ContactGroupListSchema,
        queryParams
    );
};

// --------------------------------------------------

export type useGetContactGroupOptions = QueryOptions &
    FetchOptionsWithoutResource;

export const useGetContactGroups = (options?: useGetContactGroupOptions) => {
    const { q, page, ...fetchOptions } = options ?? {};

    const params = serializeQueryParams({
        page,
        q,
    });

    const { data: groups, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/contacts/groups/resources?${params}`,
    });

    return { groups, isLoading };
};
