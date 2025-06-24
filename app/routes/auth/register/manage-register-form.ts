import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const RegisterFormSchema = z
    .object({
        address: z.string(),
        confirm_pwd: NoneEmptyStringSchema("confirm password"),
        email: NoneEmptyStringSchema("email").email(),
        first_name: NoneEmptyStringSchema("first name"),
        gender: z.string(),
        last_name: NoneEmptyStringSchema("last name"),
        password: NoneEmptyStringSchema("password").min(
            8,
            "Password must be at atleast 8 characters long"
        ),
        phone: NoneEmptyStringSchema("phone number"),
    })
    .refine((data) => data.password === data.confirm_pwd, {
        message: "Passwords do not match",
        path: ["confirm_pwd"],
    });

export type TypeRegisterForm = z.infer<typeof RegisterFormSchema>;

// ------------ end validation schema -------------

const useManageRegisterForm = () => {
    const {
        handleSubmit,
        register,
        control,
        formState: { errors },
    } = useForm<TypeRegisterForm>({
        defaultValues: {
            address: "",
            confirm_pwd: "",
            email: "",
            first_name: "",
            gender: "M",
            last_name: "",
            password: "",
            phone: "",
        },
        resolver: zodResolver(RegisterFormSchema),
    });

    const fields: FormField<TypeRegisterForm>[] = [
        {
            hasError: !!errors.first_name?.message,
            label: "First Name",
            name: "first_name",
            placeholder: "e.g: Peter",
            register,
            type: "text",
        },
        {
            hasError: !!errors.last_name?.message,
            label: "Last Name",
            name: "last_name",
            placeholder: "e.g: Mgisha",
            register,
            type: "text",
        },
        {
            hasError: !!errors.email?.message,
            label: "Email",
            name: "email",
            placeholder: "eg: email@example.com",
            register,
            type: "email",
        },
        {
            control,
            hasError: !!errors.phone?.message,
            label: "Phone Number",
            name: "phone",
            register,
            type: "phone",
        },
        {
            hasError: !!errors.address?.message,
            label: "Address",
            name: "address",
            placeholder: "Location of your business",
            register,
            type: "text",
        },
        {
            errorMessage: errors.password?.message,
            hasError: !!errors.password?.message,
            label: "Password",
            name: "password",
            placeholder: "Enter your password",
            register,
            type: "password",
        },
        {
            errorMessage: errors.confirm_pwd?.message,
            hasError: !!errors.confirm_pwd?.message,
            label: "Confirm Password",
            name: "confirm_pwd",
            placeholder: "Repeat your password",
            register,
            type: "password",
        },
    ];

    return { fields, handleSubmit };
};

export default useManageRegisterForm;
