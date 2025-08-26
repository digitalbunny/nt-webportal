import { ApiDetailsSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { PaymentStatusSchema, TimestampSchema } from "~/utils/zod-common";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { z } from "zod";

export const PaymentDetailSchema = TimestampSchema.extend({
    amount: z.coerce.number({ message: "amount must be a number" }),
    baseAmount: z.coerce
        .number({ message: "base amount must be a number" })
        .optional(),
    id: z.coerce.number({
        message: "id must be a number",
    }),
    paymentMethod: z.string().optional(),
    phoneNumber: NoneEmptyStringSchema("phone_number"),
    pricePerSms: z.coerce.number({
        message: "price_per_sms must be a number",
    }),
    provider: NoneEmptyStringSchema("provider"),
    reference: NoneEmptyStringSchema("reference"),
    smsQuantity: z.coerce.number({ message: "quantity must be a number" }),
    status: PaymentStatusSchema,
    transactionId: NoneEmptyStringSchema("transactionId").optional(),
    userId: z.coerce.number({ message: "userId" }),
    vatAmount: z.coerce
        .number({ message: "vat amount must be a number" })
        .optional(),
    vatRate: z.coerce
        .number({ message: "vat rate must be a number" })
        .optional(),
});

export type TypePaymentDetail = z.infer<typeof PaymentDetailSchema>;

export const PaymentDetailResponseSchema =
    ApiDetailsSchema(PaymentDetailSchema);
export type TypePaymentDetailResponse = z.infer<
    typeof PaymentDetailResponseSchema
>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const paymentId = String(params.paymentId);
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.get<TypePaymentDetailResponse>(
        `/payments/${paymentId}`,
        PaymentDetailResponseSchema
    );
};

type useGetPaymentOptions = FetchOptionsWithoutResource;

export const useGetPaymentDetails = (options?: useGetPaymentOptions) => {
    const { paymentId } = useParams();

    const { data: payment, isLoading } = useFetch<typeof loader>({
        ...options,
        resource: `/dashboard/bulk-sms/payments/${paymentId}/resources`,
    });

    return { isLoading, payment };
};
