import {
    AccessTypeSchema,
    SystemStatusSchema,
    TimestampSchema,
} from "~/utils/zod-common";
import { ApiListSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const SenderIdSchema = TimestampSchema.extend({
    access: AccessTypeSchema,
    description: NoneEmptyStringSchema("description"),
    id: z.coerce.number({
        message: "id must be a number",
    }),
    name: NoneEmptyStringSchema("name"),
    ownerId: z.number({ message: "owner id must be a number" }),
    ownerName: NoneEmptyStringSchema("owner name"),
    sample: NoneEmptyStringSchema("sample"),
    statusId: SystemStatusSchema,
});

export type TypeSenderId = z.infer<typeof SenderIdSchema>;
export const SenderIdListSchema = ApiListSchema(SenderIdSchema);

export type TypeSenderIdList = z.infer<typeof SenderIdListSchema>;

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<TypeSenderIdList>(
        "/sms/sender-ids",
        SenderIdListSchema,
        queryParams
    );
};

export type SenderIdOptions = QueryOptions & {
    status?: string;
};

type useGetSenderIdOptions = SenderIdOptions & FetchOptionsWithoutResource;

export const useGetSenderIdList = (options?: useGetSenderIdOptions) => {
    const { q, page, status, ...fetchOptions } = options ?? {};

    const params = serializeQueryParams({
        page,
        q,
        status,
    });

    const { data: senderIds, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/bulk-sms/sender-ids/resources?${params}`,
    });

    return { isLoading, senderIds };
};
