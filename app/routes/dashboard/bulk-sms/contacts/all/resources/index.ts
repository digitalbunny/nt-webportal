import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { PaginatedListSchema, TimestampSchema } from "~/utils/zod-common";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { type LoaderFunctionArgs } from "react-router";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const ContactSchema = TimestampSchema.extend({
    email: z.string().optional(),
    id: z.coerce.number({
        message: "id must be a number",
    }),
    names: NoneEmptyStringSchema("names"),
    number: NoneEmptyStringSchema("number"),
});

export type TypeContact = z.infer<typeof ContactSchema>;

export const ContactListSchema = PaginatedListSchema(ContactSchema);
export type TypeContactList = z.infer<typeof ContactListSchema>;

// --------------------------------------------------

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<TypeContactList>(
        `/contacts/list`,
        ContactListSchema,
        queryParams
    );
};

// --------------------------------------------------

type useGetContactOptions = QueryOptions & FetchOptionsWithoutResource;

export const useGetContacts = (options?: useGetContactOptions) => {
    const { q, page, ...fetchOptions } = options ?? {};

    const params = serializeQueryParams({
        page,
        q,
    });

    const { data: contacts, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/bulk-sms/contacts/all/resources?${params}`,
    });

    return { contacts, isLoading };
};
