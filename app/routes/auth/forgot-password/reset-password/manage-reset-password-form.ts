import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const ResetPasswordFormSchema = z
    .object({
        confirmPassword: NoneEmptyStringSchema("confirm password"),
        newPassword: z
            .string()
            .min(8, "Password must be at least 8 characters")
            .regex(/[A-Z]/, "Password must contain uppercase letter")
            .regex(/[a-z]/, "Password must contain lowercase letter")
            .regex(/[0-9]/, "Password must contain number"),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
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
            hasError: !!errors.newPassword?.message,
            label: "New Password",
            name: "newPassword",
            placeholder: "Enter your new password",
            register,
            type: "password",
        },
        {
            hasError: !!errors.confirmPassword?.message,
            label: "Confirm Password",
            name: "confirmPassword",
            placeholder: "Confirm entered password",
            register,
            type: "password",
        },
    ];

    return { fields, handleSubmit };
};

export default useManageResetPasswordForm;
