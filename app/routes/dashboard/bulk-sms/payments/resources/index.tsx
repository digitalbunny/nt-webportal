import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import {
    PaginatedListSchema,
    PaymentStatusSchema,
    TimestampSchema,
} from "~/utils/zod-common";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const PaymentSchema = TimestampSchema.extend({
    amount: z.coerce.number({ message: "amount must be a number" }),
    base_amount: z.coerce
        .number({ message: "base amount must be a number" })
        .optional(),
    id: z.coerce.number({
        message: "id must be a number",
    }),
    quantity: z.coerce.number({ message: "quantity must be a number" }),
    reference: NoneEmptyStringSchema("reference"),
    status: PaymentStatusSchema,
    user_id: z.coerce
        .number({ message: "user_id must be a string" })
        .optional(),
    vat_amount: z.coerce
        .number({ message: "base amount must be a number" })
        .optional(),
    vat_rate: z.coerce
        .number({ message: "vate rate must be a number" })
        .optional(),
});

export type TypePayment = z.infer<typeof PaymentSchema>;

export const PaymentResponseSchema = PaginatedListSchema(PaymentSchema);
export type TypePaymentResponse = z.infer<typeof PaymentResponseSchema>;

export type PaymentOptions = QueryOptions & {
    startDate?: string;
    endDate?: string;
    status?: number;
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams<PaymentOptions>(request.url);
    const { startDate, endDate, ...otherParams } = queryParams;

    return await apiRequest.get<TypePaymentResponse>(
        `/payments`,
        PaymentResponseSchema,
        {
            ...otherParams,
            "end-date": startDate,
            "start-date": endDate,
        }
    );
};

type UseGetPaymentOptions = PaymentOptions & FetchOptionsWithoutResource;

export const useGetPaymentList = (options?: UseGetPaymentOptions) => {
    const { q, page, startDate, endDate, status, ...fetchOptions } =
        options ?? {};

    const params = serializeQueryParams({
        endDate,
        page,
        q,
        startDate,
        status,
    });

    const { data: payments, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/payments/resources?${params}`,
    });

    return { isLoading, payments };
};
