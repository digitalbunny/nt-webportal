import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { SystemStatusSchema } from "~/utils/zod-common";
import { z } from "zod";

export const UserSchema = z.object(
    {
        address: NoneEmptyStringSchema("address").optional(),
        balance: z.coerce.number(),
        createdAt: NoneEmptyStringSchema("createdAt"),
        email: NoneEmptyStringSchema("email"),
        firstName: NoneEmptyStringSchema("first name"),
        id: z.coerce.number(),
        lastName: NoneEmptyStringSchema("last name"),
        phone: NoneEmptyStringSchema("phoneNumber"),
        phoneVerifiedAt: z.string().optional(),
        profileImage: z.string().optional(),
        roleId: z.coerce.number(),
        statusId: SystemStatusSchema,
        token: NoneEmptyStringSchema("token").optional(),
        updatedAt: NoneEmptyStringSchema("updated_at"),
    },
    { message: "User is required" }
);

export type UserType = z.infer<typeof UserSchema>;

export const AuthUserSchema = z.object({
    accessToken: NoneEmptyStringSchema("token"),
    user: UserSchema,
});

export type AuthUserType = z.infer<typeof AuthUserSchema>;
