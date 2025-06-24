//💡reusable zod schema & types

import {
    PaymentStatusEnum,
    PaymentStatusMap,
    SystemStatusEnum,
    SystemStatusMap,
} from "~/constants";
import { z } from "zod";

export const PaginationSchema = z.object({
    per_page: z.number({ message: "per page must be a number" }),
    total: z.number({ message: "total must be a number" }),
});

export type TPagination = z.infer<typeof PaginationSchema>;

export const PaginatedListSchema = <T extends z.ZodType>(
    schema: T
): z.ZodObject<{
    data: z.ZodArray<T>;
    pagination: z.ZodType<TPagination>;
}> => {
    return z.object(
        {
            data: z.array(schema),
            pagination: PaginationSchema,
        },
        { message: "Invalid data returned" }
    );
};

export const ListSchema = <T extends z.ZodType>(
    schema: T
): z.ZodObject<{
    data: z.ZodArray<T>;
}> => {
    return z.object(
        {
            data: z.array(schema),
        },
        { message: "Invalid data returned" }
    );
};

export const TimestampSchema = z.object({
    created_at: z.string({
        message: "createdAt must be a valid date string",
    }),
    updated_at: z.string({
        message: "updatedAt must be a valid date string",
    }),
});

export const SystemStatusSchema = z
    .nativeEnum(SystemStatusEnum)
    .transform((status) => SystemStatusMap[status]);

export const PaymentStatusSchema = z
    .nativeEnum(PaymentStatusEnum)
    .transform((status) => PaymentStatusMap[status]);
