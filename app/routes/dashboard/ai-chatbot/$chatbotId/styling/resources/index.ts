import {
    ApiDetailsSchema,
    NoneEmptyStringSchema,
    PositiveNumberSchema,
} from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { z } from "zod";

export const ChatbotSetupSchema = z.object({
    creativity: PositiveNumberSchema,
    customPrompt: NoneEmptyStringSchema("customPrompt"),
    personality: PositiveNumberSchema,
});

export const ChatbotColorsThemesSchema = z.object({
    botMessageBackground: NoneEmptyStringSchema("botMessageBackground"),
    brandColor: NoneEmptyStringSchema("brandColor"),
    userMessageBackground: NoneEmptyStringSchema("userMessageBackground"),
});

export const ChatbotStyleSchema = z.object({
    chatbotName: NoneEmptyStringSchema("chatbotName"),
    chatbotSetup: ChatbotSetupSchema,
    coloursThemes: ChatbotColorsThemesSchema,
    defaultQuestions: z.array(NoneEmptyStringSchema("defaultQuestion")),
    logoUrl: NoneEmptyStringSchema("logoUrl"),
    welcomeMessage: NoneEmptyStringSchema("welcomeMessage"),
});

export type ChatbotStyleType = z.infer<typeof ChatbotStyleSchema>;

export const ChatbotStyleDetailsSchema = ApiDetailsSchema(ChatbotStyleSchema);
export type ChatbotStyleDetailsType = z.infer<typeof ChatbotStyleDetailsSchema>;

export const chatbotStyleDetails = () => {
    return {
        data: {
            chatbotName: "Elina",
            chatbotSetup: {
                creativity: 0.7,
                customPrompt:
                    "You are a helpful assistant for customer support queries.",
                personality: 5,
            },
            coloursThemes: {
                botMessageBackground: "#E0F7FA",
                brandColor: "#00838F",
                userMessageBackground: "#C8E6C9",
            },
            defaultQuestions: [
                "How can I reset my password?",
                "What are your working hours?",
                "How do I track my order?",
            ],
            logoUrl: "https://example.com/logo.png",
            welcomeMessage: "Hi there! How can I assist you today?",
        },
    };
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.get<ChatbotStyleDetailsType>(
        "/chatbot/customization/Beatha",
        //ChatbotStyleDetailsSchema,
        z.any()
    );
};

export type ProfileOptions = FetchOptionsWithoutResource;

export const useGetChatbotStyle = (options?: ProfileOptions) => {
    const { ...fetchOptions } = options ?? {};

    const chatbotId = useParams();

    const { data, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/styling/resources`,
    });

    return { chatbotStyles: data, isLoadingChatbotStyles: isLoading };
};
