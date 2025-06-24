import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const LoginFormSchema = z.object({
    password: NoneEmptyStringSchema("password"),
    user_id: NoneEmptyStringSchema("username"),
});

export type LoginFormType = z.infer<typeof LoginFormSchema>;

// ------------ end validation schema -------------

const useManageLoginForm = () => {
    const {
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<LoginFormType>({
        defaultValues: {
            password: "gr0wN0w0Rnvr.",
            user_id: "nelson@ipfsoftwares.com",
        },
        resolver: zodResolver(LoginFormSchema),
    });

    const fields: FormField<LoginFormType>[] = [
        {
            hasError: !!errors.user_id?.message,
            inputType: "textInput",
            label: "Email or Phone number",
            name: "user_id",
            placeholder: "eg: email@example.com",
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
