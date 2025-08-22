import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const ForgotPasswordFormSchema = z.object({
    phoneNumber: NoneEmptyStringSchema("phone number"),
});

export type TypeForgotPasswordForm = z.infer<typeof ForgotPasswordFormSchema>;

// ------------ end validation schema -------------

const useManageForgotPasswordForm = () => {
    const {
        handleSubmit,
        register,
        control,
        formState: { errors },
        watch,
    } = useForm<TypeForgotPasswordForm>({
        resolver: zodResolver(ForgotPasswordFormSchema),
    });

    const fields: FormField<TypeForgotPasswordForm>[] = [
        {
            control,
            hasError: !!errors.phoneNumber?.message,
            label: "Phone Number",
            name: "phoneNumber",
            placeholder: "Enter your registered phone number",
            register,
            type: "phone",
        },
    ];

    return { fields, handleSubmit, watch };
};

export default useManageForgotPasswordForm;
