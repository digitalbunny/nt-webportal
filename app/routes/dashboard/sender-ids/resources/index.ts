import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import {
    ListSchema,
    SystemStatusSchema,
    TimestampSchema,
} from "~/utils/zod-common";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const SenderIdSchema = TimestampSchema.extend({
    access: NoneEmptyStringSchema("access"),
    id: z.coerce.number({
        message: "id must be a number",
    }),
    name: NoneEmptyStringSchema("name"),
    purpose: NoneEmptyStringSchema("purpose"),
    sample: NoneEmptyStringSchema("sample"),
    status_id: SystemStatusSchema,
    user_id: NoneEmptyStringSchema("sender_id"),
});

export type TypeSenderId = z.infer<typeof SenderIdSchema>;
export const SenderIdListSchema = ListSchema(SenderIdSchema);

export type TypeSenderIdList = z.infer<typeof SenderIdListSchema>;

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<TypeSenderIdList>(
        "/sender-ids/list",
        SenderIdListSchema,
        queryParams
    );
};

export type SenderIdOptions = QueryOptions & {
    status_id?: number;
};

type useGetSenderIdOptions = SenderIdOptions & FetchOptionsWithoutResource;

export const useGetSenderIdList = (options?: useGetSenderIdOptions) => {
    const { q, page, ...fetchOptions } = options ?? {};

    const params = serializeQueryParams({
        page,
        q,
    });

    const { data: senderIds, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/sender-ids/resources?${params}`,
    });

    return { isLoading, senderIds };
};
