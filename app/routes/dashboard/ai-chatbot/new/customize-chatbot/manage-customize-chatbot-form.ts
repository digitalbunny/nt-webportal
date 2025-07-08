import type { FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useEffect } from "react"; // Import useEffect
import { useForm } from "react-hook-form";
import { useGetChatbotStyle } from "~/routes/dashboard/ai-chatbot/$chatbotId/styling/resources";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const CustomizeChatbotFormSchema = z.object({
    botMessageBackground: NoneEmptyStringSchema(
        "botMessageBackground"
    ).optional(),
    brandColor: NoneEmptyStringSchema("brandColor").optional(),
    customPrompt: NoneEmptyStringSchema("welcome message").optional(),
    defaultQuestions: z
        .array(NoneEmptyStringSchema("default question"))
        .optional(),
    logoUrl: NoneEmptyStringSchema("logoUrl").optional(),
    personality: z.string().optional(),
    temperature: z
        .number({ message: "temperature must be a number" })
        .optional(),
    userMessageBackground: NoneEmptyStringSchema(
        "userMessageBackground"
    ).optional(),
    welcomeMessage: NoneEmptyStringSchema("welcome message").optional(),
});

export type CustomizeChatbotFormType = z.infer<
    typeof CustomizeChatbotFormSchema
>;

export const useManageCustomizeChatBotForm = () => {
    const { chatbotStyles } = useGetChatbotStyle();
    const chatbotStyle = chatbotStyles?.data;

    const formMethods = useForm<CustomizeChatbotFormType>({
        resolver: zodResolver(CustomizeChatbotFormSchema),
    });

    const {
        register,
        control,
        formState: { errors },
        reset,
        getValues,
    } = formMethods;

    useEffect(() => {
        if (chatbotStyle) {
            reset({
                botMessageBackground:
                    chatbotStyle.coloursThemes?.botMessageBackground ||
                    undefined,
                brandColor: chatbotStyle.coloursThemes?.brandColor || undefined,
                customPrompt:
                    chatbotStyle.chatbotSetup?.customPrompt || undefined,
                defaultQuestions: chatbotStyle.defaultQuestions || undefined,
                logoUrl: chatbotStyle.logoUrl || undefined,
                temperature: chatbotStyle.chatbotSetup?.creativity || undefined,
                userMessageBackground:
                    chatbotStyle.coloursThemes?.userMessageBackground ||
                    undefined,
                welcomeMessage: chatbotStyle.welcomeMessage || undefined,
            });
        }
    }, [chatbotStyle, reset]);

    console.log(["======errors"], errors);

    const fields: FormField<CustomizeChatbotFormType>[] = [
        {
            control,
            errorMessage: errors.logoUrl?.message,
            hasError: !!errors.logoUrl?.message,
            inputType: "avatar-input",
            label: "Upload your logo",
            name: "logoUrl",
            register,
        },
        {
            errorMessage: errors.personality?.message,
            hasError: !!errors.personality?.message,
            inputType: "select",
            label: "Personality",
            name: "personality",
            placeholder: "Select",
            register,
        },
        {
            errorMessage: errors.customPrompt?.message,
            hasError: !!errors.customPrompt?.message,
            inputType: "textarea",
            label: "Custom Prompt",
            name: "customPrompt",
            placeholder: "Enter your chatbot custom prompt",
            register,
        },
        {
            errorMessage: errors.welcomeMessage?.message,
            hasError: !!errors.welcomeMessage?.message,
            label: "Welcome Message",
            name: "welcomeMessage",
            placeholder: "Enter welcome message",
            register,
        },
    ];

    return { chatbotStyle, fields, formMethods, getValues, register };
};
