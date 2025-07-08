//💡reusable zod schema & types

import {
    PaymentStatusEnum,
    PaymentStatusMap,
    SystemStatusEnum,
    SystemStatusMap,
} from "~/constants";
import { formatDate } from "~/utils/index";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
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

// --------------------------------------------------------------------------

export const DateSchema = (label: string) =>
    NoneEmptyStringSchema(label)
        .refine(
            (date) => {
                const dateSchema = z.string().date();
                const datetimeSchema = z.string().datetime();

                if (dateSchema.safeParse(date).success) return true;
                else return datetimeSchema.safeParse(date).success;
            },
            { message: "invalid date" }
        )
        .transform((date) => formatDate(date));

export const DateTimeSchema = (label: string, format?: string) =>
    NoneEmptyStringSchema(label)
        .datetime(`${label} must be a valid date time`)
        .transform((date) => formatDate(date, format || "MMM DD, YYYY hh:mmA"));

//--------------------------------------------------------------
