import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const VerifyOtpFormSchema = z.object({
    token: NoneEmptyStringSchema("token"),
});

export type TypeVerifyOtpForm = z.infer<typeof VerifyOtpFormSchema>;

// ------------ end validation schema -------------

const useManageVerifyOtpForm = () => {
    const {
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<TypeVerifyOtpForm>({
        resolver: zodResolver(VerifyOtpFormSchema),
    });

    const fields: FormField<TypeVerifyOtpForm>[] = [
        {
            hasError: !!errors.token?.message,
            label: "OTP Code",
            name: "token",
            placeholder: "e.g. 123456",
            register,
        },
    ];

    return { fields, handleSubmit };
};

export default useManageVerifyOtpForm;
