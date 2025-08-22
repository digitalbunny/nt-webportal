import { type ChatbotStyleType } from "~/routes/dashboard/ai-chatbot/$chatbotId/styling/resources";
import type { FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const personality = [
    { id: "friendly", name: "Friendly" },
    { id: "professional", name: "Professional" },
    { id: "witty", name: "Witty" },
    { id: "empathetic", name: "Empathetic" },
    { id: "concise", name: "Concise" },
];

export const CustomizeChatbotFormSchema = z.object({
    botMessageBackground: NoneEmptyStringSchema(
        "botMessageBackground"
    ).optional(),
    brandColor: NoneEmptyStringSchema("brandColor").optional(),
    chatbotName: NoneEmptyStringSchema("chatbotName").optional(),
    customPrompt: NoneEmptyStringSchema("welcome message").optional(),
    defaultQuestions: z
        .array(NoneEmptyStringSchema("default question"))
        .optional(),
    logoUrl: NoneEmptyStringSchema("logoUrl").optional(),
    maxWords: z.string().optional(),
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

export const useManageCustomizeChatBotForm = ({
    chatbotStyle,
}: {
    chatbotStyle?: ChatbotStyleType;
}) => {
    const formMethods = useForm<CustomizeChatbotFormType>({
        resolver: zodResolver(CustomizeChatbotFormSchema),
    });

    const personalityOptions = personality.map((el) => ({
        label: el.name,
        selected: false,
        value: el.id,
    }));

    const maximumWordOptions = Array.from({ length: 8 }, (_, index) => ({
        label: String((index + 1) * 25),
        selected: false,
        value: (index + 1) * 25,
    }));

    const {
        register,
        control,
        reset,
        formState: { errors },
        getValues,
    } = formMethods;

    useEffect(() => {
        const formValues = getValues();
        const hasFormValues = Object.values(formValues).some(
            (value) => value !== undefined && value !== null && value !== ""
        );

        if (hasFormValues) {
            reset(formValues);
        } else if (chatbotStyle) {
            reset({
                botMessageBackground:
                    chatbotStyle?.coloursThemes?.botMessageBackground,
                brandColor: chatbotStyle?.coloursThemes?.brandColor,
                chatbotName: chatbotStyle?.chatbotName,
                customPrompt: chatbotStyle?.chatbotSetup?.customPrompt,
                defaultQuestions: chatbotStyle?.defaultQuestions,
                logoUrl: chatbotStyle?.logoUrl,
                personality: chatbotStyle?.chatbotSetup?.personality,
                temperature: chatbotStyle?.chatbotSetup?.creativity,
                userMessageBackground:
                    chatbotStyle?.coloursThemes?.userMessageBackground,
                welcomeMessage: chatbotStyle?.welcomeMessage,
            });
        }
    }, [chatbotStyle, reset, getValues]);

    const fields: FormField<CustomizeChatbotFormType>[] = [
        {
            errorMessage: errors.chatbotName?.message,
            hasError: !!errors.chatbotName?.message,
            label: "Chatbot Name",
            name: "chatbotName",
            placeholder: "Change chatbot name",
            register,
        },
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
            defaultValue: chatbotStyle?.chatbotSetup?.personality,
            errorMessage: errors.personality?.message,
            hasError: !!errors.personality?.message,
            inputType: "select",
            label: "Personality",
            name: "personality",
            options: personalityOptions,
            placeholder: "Select",
            register,
        },
        {
            defaultValue: chatbotStyle?.chatbotSetup?.maxWords,
            errorMessage: errors.maxWords?.message,
            hasError: !!errors.maxWords?.message,
            inputType: "select",
            label: "Maximum Words",
            name: "maxWords",
            options: maximumWordOptions,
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
