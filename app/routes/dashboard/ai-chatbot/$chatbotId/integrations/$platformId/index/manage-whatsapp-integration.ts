import type { FormField } from "~/utils/render-form-field";
import { TanzaniaMobileNumberSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const WhatsappIntegrationFormSchema = z
    .object({
        chatbotPhoneNumber: TanzaniaMobileNumberSchema,
        contactPhone: TanzaniaMobileNumberSchema,
    })
    .refine((data) => data.contactPhone !== data.chatbotPhoneNumber, {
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
            errorMessage: errors.chatbotPhoneNumber?.message,
            hasError: !!errors.chatbotPhoneNumber?.message,
            label: "Whatsapp Number",
            name: "chatbotPhoneNumber",
            placeholder: "Enter this chatbot's whatsapp number",
            register,
        },
        {
            errorMessage: errors.contactPhone?.message,
            hasError: !!errors.contactPhone?.message,
            label: "Contact Phone Number",
            name: "contactPhone",
            placeholder: "Enter your contact phone number",
            register,
        },
    ];

    return { fields, handleSubmit };
};
