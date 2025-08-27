import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const LoginFormSchema = z.object({
    password: NoneEmptyStringSchema("password"),
    phoneNumber: z
        .string()
        .regex(/^\d{12}$/, "Phone number must be exactly 12 digits"),
});

export type LoginFormType = z.infer<typeof LoginFormSchema>;

// ------------ end validation schema -------------

const useManageLoginForm = () => {
    const {
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<LoginFormType>({
        resolver: zodResolver(LoginFormSchema),
    });

    const fields: FormField<LoginFormType>[] = [
        {
            hasError: !!errors.phoneNumber?.message,
            inputType: "textInput",
            label: "Phone number",
            maxLength: 12,
            name: "phoneNumber",
            placeholder: "eg: 255743123456",
            register,
        },
        {
            hasError: !!errors.password?.message,
            inputType: "textInput",
            label: "Password",
            name: "password",
            placeholder: "Enter your password",
            register,
            type: "password",
        },
    ];

    return { fields, handleSubmit };
};

export default useManageLoginForm;
