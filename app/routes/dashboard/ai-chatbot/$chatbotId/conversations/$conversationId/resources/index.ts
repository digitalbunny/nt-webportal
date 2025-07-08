import { ApiDetailsSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { DateTimeSchema } from "~/utils/zod-common";
import { z } from "zod";

const SenderSchema = z.object({
    avatar: NoneEmptyStringSchema("avatar"),
    name: NoneEmptyStringSchema("name"),
});

const MessageSchema = z.object({
    Id: NoneEmptyStringSchema("Id"),
    Message: NoneEmptyStringSchema("Message"),
    Sender: SenderSchema,
    Status: NoneEmptyStringSchema("Status"),
    Time: DateTimeSchema("Time"),
});
export type MessageType = z.infer<typeof MessageSchema>;

const SessionDetailsSchema = z.object({
    Browser: NoneEmptyStringSchema("Browser"),
    Country: NoneEmptyStringSchema("Country"),
    Device: NoneEmptyStringSchema("Device"),
    "Ip address": NoneEmptyStringSchema("IpAddress").optional(),
    Location: NoneEmptyStringSchema("Location"),
    Time: DateTimeSchema("Time"),
});
export type SessionDetails = z.infer<typeof SessionDetailsSchema>;

export const ConversationSchema = z.object({
    Messages: z.array(MessageSchema),
    Status: NoneEmptyStringSchema("Status"),
    assignedOperator: z.null(),
    sessionDetails: SessionDetailsSchema,
});

export type ConversationType = z.infer<typeof ConversationSchema>;

export const ConversationDetailsSchema = ApiDetailsSchema(ConversationSchema);
export type ConversationDetailsType = z.infer<typeof ConversationDetailsSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const conversationId = params.conversationId;
    //const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<ConversationDetailsType>(
        `/support/session/${conversationId}/messages`,
        //ConversationDetailsSchema,
        z.any()
    );
};

export type ConversationOptions = FetchOptionsWithoutResource & {
    conversationId: string | undefined;
};

export const useGetConversationDetails = (
    options?: FetchOptionsWithoutResource
) => {
    const { ...fetchOptions } = options ?? {};

    const { chatbotId, conversationId } = useParams();

    const { data, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/conversations/${conversationId}/resources`,
    });

    return {
        conversationDetails: data,
        isLoadingConversationDetails: isLoading,
    };
};
