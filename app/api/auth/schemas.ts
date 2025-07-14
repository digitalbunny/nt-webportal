import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { SystemStatusSchema } from "~/utils/zod-common";
import { z } from "zod";

export const UserSchema = z.object(
    {
        added_by: z.coerce.number(),
        address: NoneEmptyStringSchema("address"),
        avatar_url: z.string().optional(),
        balance: z.coerce.number(),
        created_at: NoneEmptyStringSchema("created_at"),
        email: NoneEmptyStringSchema("email"),
        email_verified_at: z.string().optional().nullable(),
        first_name: NoneEmptyStringSchema("first name"),
        gender: NoneEmptyStringSchema("gender"),
        id: z.coerce.number(),
        last_name: NoneEmptyStringSchema("last name"),
        phone: NoneEmptyStringSchema("phone"),
        phone_verified_at: z.string().optional().nullable(),
        role_id: z.coerce.number(),
        status_id: SystemStatusSchema,
        token: NoneEmptyStringSchema("token").optional(),
        updated_at: NoneEmptyStringSchema("updated_at"),
    },
    { message: "User is required" }
);

export type UserType = z.infer<typeof UserSchema>;

export const AuthUserSchema = z.object({
    token: NoneEmptyStringSchema("token"),
    user: UserSchema,
});

export type AuthUserType = z.infer<typeof AuthUserSchema>;
