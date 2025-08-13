import { ApiListSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { PaymentStatusSchema, TimestampSchema } from "~/utils/zod-common";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import type { QueryOptions } from "~/types";
import { serializeQueryParams } from "r3-utils/utils";
import { z } from "zod";

export const PaymentSchema = TimestampSchema.extend({
    amount: z.coerce.number({ message: "amount must be a number" }),
    baseAmount: z.coerce
        .number({ message: "base amount must be a number" })
        .optional(),
    id: z.coerce.number({
        message: "id must be a number",
    }),
    referenceNumber: NoneEmptyStringSchema("reference"),
    smsQuantity: z.coerce.number({ message: "quantity must be a number" }),
    status: PaymentStatusSchema,
    userId: z.coerce.number({ message: "user_id must be a string" }).optional(),
    vatAmount: z.coerce
        .number({ message: "base amount must be a number" })
        .optional(),
    vatRate: z.coerce
        .number({ message: "vate rate must be a number" })
        .optional(),
});

export type TypePayment = z.infer<typeof PaymentSchema>;

export const PaymentResponseSchema = ApiListSchema(PaymentSchema);
export type TypePaymentResponse = z.infer<typeof PaymentResponseSchema>;

export type PaymentOptions = QueryOptions & {
    startDate?: string;
    endDate?: string;
    status?: number;
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    //const queryParams = parseSearchParams<PaymentOptions>(request.url);
    //const { startDate, endDate, ...otherParams } = queryParams;

    const response = await apiRequest.get<TypePaymentResponse>(
        `/payments`,
        PaymentResponseSchema
        //z.any()
        // {
        //     ...otherParams,
        //     "end-date": startDate,
        //     "start-date": endDate,
        // }
    );

    console.log(response);
    return response;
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
