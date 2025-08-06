import type { FormField } from "~/utils/render-form-field";
import { TanzaniaMobileNumberSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const WhatsappIntegrationFormSchema = z
    .object({
        contactPhoneNumber: TanzaniaMobileNumberSchema,
        phoneNumber: TanzaniaMobileNumberSchema,
    })
    .refine((data) => data.contactPhoneNumber !== data.phoneNumber, {
        message: "Contact phone number and Whatsapp number cannot be the same",
        path: ["contactPhoneNumber"],
    });
export type WhatsappIntegrationFormType = z.infer<
    typeof WhatsappIntegrationFormSchema
>;

export const useManageWhatsappIntegration = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<WhatsappIntegrationFormType>({
        resolver: zodResolver(WhatsappIntegrationFormSchema),
    });

    const fields: FormField<WhatsappIntegrationFormType>[] = [
        {
            errorMessage: errors.phoneNumber?.message,
            hasError: !!errors.phoneNumber?.message,
            label: "Whatsapp Number",
            name: "phoneNumber",
            placeholder: "Enter this chatbot's whatsapp number",
            register,
        },
        {
            errorMessage: errors.contactPhoneNumber?.message,
            hasError: !!errors.contactPhoneNumber?.message,
            label: "Contact Phone Number",
            name: "contactPhoneNumber",
            placeholder: "Enter your contact phone number",
            register,
        },
    ];

    return { fields, handleSubmit };
};
