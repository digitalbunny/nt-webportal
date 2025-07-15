import {
    ApiDetailsSchema,
    NoneEmptyStringSchema,
    PositiveNumberSchema,
} from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { z } from "zod";

export const PlatformSchema = z.object({
    description: NoneEmptyStringSchema("description"),
    id: PositiveNumberSchema,
    logoUrl: NoneEmptyStringSchema("logoUrl").optional(),
    platform: NoneEmptyStringSchema("platform"),
});

export const IntegrationsSchema = z.object({
    chatBubble: NoneEmptyStringSchema("chatBubble"),
    directLink: NoneEmptyStringSchema("directLink"),
    platformIntegrations: z.array(PlatformSchema),
});

export type IntegrationsType = z.infer<typeof IntegrationsSchema>;

export const IntegrationDetailsSchema = ApiDetailsSchema(IntegrationsSchema);
export type IntegrationDetailsType = z.infer<typeof IntegrationDetailsSchema>;

const integrationDetails: IntegrationDetailsType = {
    // Removed the function wrapper
    data: {
        chatBubble:
            "function shuffleArray(array) {\n" + // Corrected camelCase
            "    for (let i = array.length - 1; i > 0; i--) {\n" +
            "        const j = Math.floor(Math.random() * (i + 1));\n" +
            "        [array[i], array[j]] = [array[j], array[i]]; // ES6 swap\n" +
            "    }\n" +
            "}",
        directLink:
            "function debounce(func, delay) {\n" +
            "    let timeout;\n" +
            "    return function(...args) {\n" +
            "        const context = this;\n" +
            "        clearTimeout(timeout);\n" +
            "        timeout = setTimeout(() => func.apply(context, args), delay);\n" +
            "    };\n" +
            "}",
        platformIntegrations: [
            {
                description:
                    "To access your chatbot using What’sApp Business, connect your What’sApp.",
                id: 1,
                platform: "Whatsapp",
            },
        ],
    },
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.mockDetails<IntegrationDetailsType>(
        integrationDetails,
        IntegrationDetailsSchema
    );
};

export const useGetIntegrations = (options?: FetchOptionsWithoutResource) => {
    const { ...fetchOptions } = options ?? {};

    const chatbotId = useParams();

    const { data, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/integrations/resources`,
    });

    return { integrationDetails: data, isLoadingIntegrationDetails: isLoading };
};
