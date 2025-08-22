import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const RegisterFormSchema = z
    .object({
        address: z.string(),
        confirmPassword: NoneEmptyStringSchema("confirm password"),
        email: NoneEmptyStringSchema("email").email(),
        firstName: NoneEmptyStringSchema("firstName"),
        lastName: NoneEmptyStringSchema("last name"),
        password: NoneEmptyStringSchema("password").min(
            8,
            "Password must be at atleast 8 characters long"
        ),
        phone: NoneEmptyStringSchema("phone number"),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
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
            confirmPassword: "",
            email: "",
            firstName: "",
            lastName: "",
            password: "",
            phone: "",
        },
        resolver: zodResolver(RegisterFormSchema),
    });

    const fields: FormField<TypeRegisterForm>[] = [
        {
            hasError: !!errors.firstName?.message,
            label: "First Name",
            name: "firstName",
            placeholder: "e.g: Peter",
            register,
            type: "text",
        },
        {
            hasError: !!errors.lastName?.message,
            label: "Last Name",
            name: "lastName",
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
            errorMessage: errors.confirmPassword?.message,
            hasError: !!errors.confirmPassword?.message,
            label: "Confirm Password",
            name: "confirmPassword",
            placeholder: "Repeat your password",
            register,
            type: "password",
        },
    ];

    return { fields, handleSubmit };
};

export default useManageRegisterForm;
