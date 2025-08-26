import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiDetailsSchema } from "r3-utils/zod-common";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { type LoaderFunctionArgs } from "react-router";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const BalanceSchema = z.object({
    balance: z.coerce.number({
        message: "balance must be a number",
    }),
    contacts: z.coerce.number({
        message: "contacts must be a number",
    }),
    delivery_rate: z.coerce.number({
        message: "sender_ids must be a number",
    }),
    orders: z.coerce.number({
        message: "order must be a number",
    }),
    sender_ids: z.coerce.number({
        message: "sender_ids must be a number",
    }),
    total_sms: z.coerce.number({
        message: "sender_ids must be a number",
    }),
});

export type TypeBalance = z.infer<typeof BalanceSchema>;

export const BalanceDetailSchema = ApiDetailsSchema(BalanceSchema);

export type TypeBalanceResponse = z.infer<typeof BalanceDetailSchema>;

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<TypeBalanceResponse>(
        "/users/stats",
        BalanceDetailSchema,
        queryParams
    );
};

export type BalanceOptions = QueryOptions & FetchOptionsWithoutResource;

export const useGetBalance = (options?: BalanceOptions) => {
    const { q, page, ...fetchOptions } = options ?? {};

    const params = serializeQueryParams({
        page,
        q,
    });

    const { data: balance, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/bulk-sms/campaigns/resources/balances?${params}`,
    });

    return { balance, isLoading };
};
