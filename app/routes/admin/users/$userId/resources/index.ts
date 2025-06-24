import { ApiDetailsSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { SystemStatusSchema, TimestampSchema } from "~/utils/zod-common";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { UserSchema } from "~/api/auth/schemas";
import { z } from "zod";

export const OrderSchema = TimestampSchema.extend({
    amount: z.coerce.number({ message: "amount must be a number" }),
    base_amount: z.coerce
        .number({ message: "base amount must be a number" })
        .optional(),
    id: z.coerce.number({
        message: "id must be a number",
    }),
    quantity: z.coerce.number({ message: "quantity must be a number" }),
    reference: NoneEmptyStringSchema("reference"),
    status_id: SystemStatusSchema,
    user_id: z.coerce.number({ message: "user_id must be a number" }),
    vat_amount: z.coerce
        .number({ message: "base amount must be a number" })
        .optional(),
    vat_rate: z.coerce.number({ message: "vate rate must be a number" }),
});

export type TypeOrder = z.infer<typeof OrderSchema>;

export const SenderIdSchema = TimestampSchema.extend({
    access: NoneEmptyStringSchema("access"),
    id: z.coerce.number({
        message: "id must be a number",
    }),
    name: NoneEmptyStringSchema("name"),
    purpose: NoneEmptyStringSchema("purpose"),
    sample: NoneEmptyStringSchema("sample"),
    status_id: z.coerce.number({
        message: "status id must be a number",
    }),
    user_id: z.coerce.number({ message: "user_id must be a number" }),
});

export type TypeSenderId = z.infer<typeof SenderIdSchema>;

export const UserDetailSchema = z.object({
    orders: z.array(OrderSchema),
    senderIds: z.array(SenderIdSchema),
    user: UserSchema,
});

export type TypeUserDetail = z.infer<typeof UserDetailSchema>;

export const UserDetailResponseSchema = ApiDetailsSchema(UserDetailSchema);
export type TypeUserDetailResponse = z.infer<typeof UserDetailResponseSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const userId = String(params.userId);
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.get<TypeUserDetailResponse>(
        `/users/${userId}`,
        UserDetailResponseSchema
    );
};

export const useGetUserDetails = (options?: FetchOptionsWithoutResource) => {
    const { userId } = useParams();

    const { data: userDetails, isLoading } = useFetch<typeof loader>({
        ...options,
        resource: `/admin/users/${userId}/resources`,
    });

    return { isLoading, userDetails };
};
