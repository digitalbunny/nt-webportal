import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const VerifyAccountFormSchema = z.object({
    phone: NoneEmptyStringSchema("phone number"),
    token: NoneEmptyStringSchema("otp"),
});

export type TypeVerifyAccountForm = z.infer<typeof VerifyAccountFormSchema>;

// ------------ end validation schema -------------

const useManageVerifyAccountForm = () => {
    const {
        handleSubmit,
        register,
        control,
        formState: { errors },
    } = useForm<TypeVerifyAccountForm>({
        resolver: zodResolver(VerifyAccountFormSchema),
    });

    const fields: FormField<TypeVerifyAccountForm>[] = [
        {
            control,
            hasError: !!errors.phone?.message,
            label: "Phone Number",
            name: "phone",
            register,
            type: "phone",
        },
        {
            hasError: !!errors.token?.message,
            label: "OTP",
            name: "token",
            placeholder: "e.g. 123456",
            register,
        },
    ];

    return { fields, handleSubmit };
};

export default useManageVerifyAccountForm;
