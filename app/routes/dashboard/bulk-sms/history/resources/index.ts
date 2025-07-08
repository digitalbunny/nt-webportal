import { ApiDetailsSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import {
    ListSchema,
    PaginationSchema,
    SystemStatusSchema,
    TimestampSchema,
} from "~/utils/zod-common";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const MessageSchema = TimestampSchema.extend({
    attempts: z.coerce.number({ message: "attempts must be anumber" }),
    created_by: NoneEmptyStringSchema("created_by"),
    credits: z.coerce.number({ message: "credit must be a number" }),
    id: z.coerce.number({
        message: "id must be a number",
    }),
    is_queued: z.coerce.number({ message: "is_queued must be anumber" }),
    message: NoneEmptyStringSchema("message"),
    recipient: NoneEmptyStringSchema("recipient"),
    refunded: z.coerce.number({ message: "refunded must be anumber" }),
    schedule: NoneEmptyStringSchema("schedule"),
    sender_id: NoneEmptyStringSchema("sender_id"),
    status_id: SystemStatusSchema,
});

export type TypeMessage = z.infer<typeof MessageSchema>;

export const SmsHistrorySchema = z.object({
    accepted: z.coerce.number({ message: "accepted must be a number" }),
    delivered: z.coerce.number({ message: "delivered must be a number" }),
    outgoings: PaginationSchema.merge(ListSchema(MessageSchema)),
    pending: z.coerce.number({ message: "pending must be a number" }),
    sent: z.coerce.number({ message: "sent must be a number" }),
    undelivered: z.coerce.number({ message: "undelivered must be a number" }),
});

export type TypeSmsHistory = z.infer<typeof SmsHistrorySchema>;

export const SmsHistoryResponse = ApiDetailsSchema(SmsHistrorySchema);
export type TypeSmsHistoryResponse = z.infer<typeof SmsHistoryResponse>;

// --------------------------------------------------

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams<SmsHistoryOptions>(request.url);
    const { startDate, endDate, ...defaultParams } = queryParams;

    return await apiRequest.get<TypeSmsHistoryResponse>(
        `/smses/history/records/${queryParams.page_size ?? 10}`,
        SmsHistoryResponse,
        {
            ...defaultParams,
            "end-date": endDate,
            "start-date": startDate,
        }
    );
};

// --------------------------------------------------

export type SmsHistoryOptions = QueryOptions & {
    startDate?: string;
    endDate?: string;
    status?: number;
};

type useGetSmsHistoryOptions = SmsHistoryOptions & FetchOptionsWithoutResource;

export const useGetSmsHistory = (options?: useGetSmsHistoryOptions) => {
    const { q, page, startDate, endDate, status, ...fetchOptions } =
        options ?? {};

    const params = serializeQueryParams({
        endDate,
        page,
        q,
        startDate,
        status,
    });

    const { data: smsHistory, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/history/resources?${params}`,
    });
    return { isLoading, smsHistory };
};
