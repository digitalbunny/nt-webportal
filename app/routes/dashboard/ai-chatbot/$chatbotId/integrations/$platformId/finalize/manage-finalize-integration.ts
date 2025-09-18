import {
    NoneEmptyStringSchema,
    TanzaniaMobileNumberSchema,
} from "r3-utils/zod-common";
import type { ChatbotPlatformType } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/resources";
import type { FormField } from "~/utils/render-form-field";
import { useForm } from "react-hook-form";
import { useLocationState } from "r3-utils/hooks";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const FinalizeIntegrationFormSchema = z.object({
    accessToken: NoneEmptyStringSchema("access token"),
    chatbotPhoneNumber: TanzaniaMobileNumberSchema,
    chatbotPhoneNumberId: NoneEmptyStringSchema("chatbot phone number id"),
    contactPhone: TanzaniaMobileNumberSchema,
    verifyToken: NoneEmptyStringSchema("verify token"),
});
export type FinalizeIntegrationFormType = z.infer<
    typeof FinalizeIntegrationFormSchema
>;

export const useManageFinalizeIntegration = () => {
    const activePlatformData = useLocationState<ChatbotPlatformType>();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FinalizeIntegrationFormType>({
        defaultValues: {
            chatbotPhoneNumber: activePlatformData?.chatbotPhoneNumber,
            contactPhone: activePlatformData?.contactPhone,
        },
        resolver: zodResolver(FinalizeIntegrationFormSchema),
    });

    const fields: FormField<FinalizeIntegrationFormType>[] = [
        {
            errorMessage: errors.chatbotPhoneNumberId?.message,
            hasError: !!errors.chatbotPhoneNumberId?.message,
            label: "Chatbot Phone Number ID",
            name: "chatbotPhoneNumberId",
            placeholder: "Enter this chatbot's phone number identification",
            register,
        },
        {
            errorMessage: errors.verifyToken?.message,
            hasError: !!errors.verifyToken?.message,
            label: "Verify Token",
            name: "verifyToken",
            placeholder: "Enter the verification token",
            register,
        },
        {
            errorMessage: errors.accessToken?.message,
            hasError: !!errors.accessToken?.message,
            label: "Access Token",
            name: "accessToken",
            placeholder: "Enter the access token",
            register,
        },
    ];

    return { fields, handleSubmit };
};
