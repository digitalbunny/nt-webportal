import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const ResetPasswordFormSchema = z
    .object({
        confirm_password: NoneEmptyStringSchema("confirm password"),
        new_password: z
            .string()
            .min(8, "Password must be at least 8 characters")
            .regex(/[A-Z]/, "Password must contain uppercase letter")
            .regex(/[a-z]/, "Password must contain lowercase letter")
            .regex(/[0-9]/, "Password must contain number"),
        old_password: NoneEmptyStringSchema("old password"), // Required by API
    })
    .refine((data) => data.new_password === data.confirm_password, {
        message: "Passwords don't match",
        path: ["confirm_password"],
    });

export type TypeResetPasswordForm = z.infer<typeof ResetPasswordFormSchema>;

// ------------ end validation schema -------------

const useManageResetPasswordForm = () => {
    const {
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<TypeResetPasswordForm>({
        resolver: zodResolver(ResetPasswordFormSchema),
    });

    const fields: FormField<TypeResetPasswordForm>[] = [
        {
            hasError: !!errors.old_password?.message,
            label: "Old Password",
            name: "old_password",
            placeholder: "Enter your old password",
            register,
            type: "password",
        },
        {
            hasError: !!errors.new_password?.message,
            label: "New Password",
            name: "new_password",
            placeholder: "Enter your old password",
            register,
            type: "password",
        },
        {
            hasError: !!errors.confirm_password?.message,
            label: "Confirm Password",
            name: "confirm_password",
            placeholder: "Enter your old password",
            register,
            type: "password",
        },
    ];

    return { fields, handleSubmit };
};

export default useManageResetPasswordForm;
