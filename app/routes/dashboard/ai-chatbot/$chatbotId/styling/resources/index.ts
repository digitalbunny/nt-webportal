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
    creativity: PositiveNumberSchema.optional(),
    customPrompt: NoneEmptyStringSchema("customPrompt").optional(),
    personality: NoneEmptyStringSchema("personality").optional(),
});

export const ChatbotColorsThemesSchema = z.object({
    botMessageBackground: NoneEmptyStringSchema(
        "botMessageBackground"
    ).optional(),
    brandColor: NoneEmptyStringSchema("brandColor").optional(),
    userMessageBackground: NoneEmptyStringSchema(
        "userMessageBackground"
    ).optional(),
});

export const ChatbotStyleSchema = z.object({
    chatbotName: NoneEmptyStringSchema("chatbotName").optional(),
    chatbotSetup: ChatbotSetupSchema.optional(),
    coloursThemes: ChatbotColorsThemesSchema.optional(),
    defaultQuestions: z
        .array(NoneEmptyStringSchema("defaultQuestion"))
        .optional(),
    logoUrl: NoneEmptyStringSchema("logoUrl").optional(),
    welcomeMessage: NoneEmptyStringSchema("welcomeMessage").optional(),
});

export type ChatbotStyleType = z.infer<typeof ChatbotStyleSchema>;

export const ChatbotStyleDetailsSchema = ApiDetailsSchema(ChatbotStyleSchema);
export type ChatbotStyleDetailsType = z.infer<typeof ChatbotStyleDetailsSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const chatbotId = params.chatbotId;
    const response = await apiRequest.get<ChatbotStyleDetailsType>(
        `/chatbot/customization/${chatbotId}`,
        ChatbotStyleDetailsSchema
    );
    console.log(["=========response"], response);
    return response;
};

export type ProfileOptions = FetchOptionsWithoutResource;

export const useGetChatbotStyleFromStyling = (options?: ProfileOptions) => {
    const { ...fetchOptions } = options ?? {};

    const params = useParams();
    const chatbotId = params.chatbotId;

    const { data, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/styling/resources`,
    });

    return { chatbotStyles: data, isLoadingChatbotStyles: isLoading };
};
