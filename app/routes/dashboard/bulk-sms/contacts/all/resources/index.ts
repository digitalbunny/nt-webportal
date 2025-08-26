import { ApiListSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { type LoaderFunctionArgs } from "react-router";
import type { QueryOptions } from "~/types";
import { TimestampSchema } from "~/utils/zod-common";
import { z } from "zod";

const groupSchema = z.object({
    id: z.coerce.number(),
    name: NoneEmptyStringSchema("name"),
});

export const ContactSchema = TimestampSchema.extend({
    email: z.string().optional(),
    groups: z.array(groupSchema),
    id: z.coerce.string(),
    names: NoneEmptyStringSchema("names"),
    number: NoneEmptyStringSchema("number"),
});

export type TypeContact = z.infer<typeof ContactSchema>;

export const ContactListSchema = ApiListSchema(ContactSchema);
export type TypeContactList = z.infer<typeof ContactListSchema>;

// --------------------------------------------------

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<TypeContactList>(
        `/contacts`,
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
