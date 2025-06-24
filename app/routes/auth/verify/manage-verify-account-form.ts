import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const VerifyAccountFormSchema = z.object({
    code: z.coerce.number({ message: "code must be a number" }),
    phone: NoneEmptyStringSchema("phone number"),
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
            hasError: !!errors.code?.message,
            label: "OTP",
            name: "code",
            placeholder: "e.g. 123456",
            register,
            type: "number",
        },
    ];

    return { fields, handleSubmit };
};

export default useManageVerifyAccountForm;
