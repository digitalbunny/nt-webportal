import { type ActionFunctionArgs, Link, Outlet } from "react-router";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import ChatPage from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/chat-section/chat-page";
import { ExclamationTriangleIcon } from "~/components/icons";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import IconButton from "~/components/buttons/icon-button";
import { useGetChatbotStyleFromStyling } from "~/routes/dashboard/ai-chatbot/$chatbotId/styling/resources";
import { useGetFailedQueryList } from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/failed-queries/resources";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);

    const chatbotId = params.chatbotId;
    const conversationId = params.conversationId;

    return await apiRequest.post(
        `/message/${chatbotId}/session/${conversationId}`,
        {
            onSuccessRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/conversations/${conversationId}`,
            successMessage: "Message sent successfully!",
        }
    );
};

const ConversationDetails = () => {
    const { chatbotStyles } = useGetChatbotStyleFromStyling();
    const { failedQueriesList } = useGetFailedQueryList();

    return (
        <>
            <Outlet />
            <div className={"flex h-full w-full flex-col overflow-hidden"}>
                <div
                    className={
                        "flex w-full items-center justify-between border-b border-gray-200 bg-white px-4 py-4"
                    }
                >
                    <div className={"flex items-center gap-2"}>
                        <div
                            className={"bg-secondary-500 size-3 rounded-full"}
                        />
                        <h1 className={"flex-shrink-0 text-lg font-medium"}>
                            {chatbotStyles?.data.chatbotName || "Bot"} is Active
                        </h1>
                    </div>
                    <div className={"flex gap-4"}>
                        <Link
                            to={"failed-queries"}
                            className={"flex items-center gap-1"}
                        >
                            <IconButton
                                icon={
                                    <ExclamationTriangleIcon
                                        className={
                                            "!border-none !p-0 text-amber-500"
                                        }
                                    />
                                }
                            />
                            <span className={"text-primary-400 text-sm"}>
                                {failedQueriesList?.data.length}
                            </span>
                        </Link>
                    </div>
                </div>
                <ChatPage />
            </div>
        </>
    );
};

export default ConversationDetails;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
