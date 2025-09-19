import {
    ApiRequest,
    HttpClientType,
    TokenRequirement,
} from "~/utils/api-request/api-request.server";
import { type ActionFunctionArgs } from "react-router";
import ChatbotPreviewHeader from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/chatbot-header";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import PageHeader from "~/components/page-header";
import { parseSearchParams } from "r3-utils/utils";
import PreviewChatbotMessagesSection from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/chatbot-messages";
import PreviewChatbotPage from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/chatbot-background";
import PreviewProvider from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/preview-context";
import { RingSpinnerIcon } from "~/components/icons";
import { useGetChatbotStyleFromStyling } from "~/routes/dashboard/ai-chatbot/$chatbotId/styling/resources";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(
        request,
        HttpClientType.AI,
        TokenRequirement.NOT_REQUIRED
    );

    const chatbotId = params.chatbotId;
    const { sessionId } = parseSearchParams(request.url);

    const response = await apiRequest.post(
        `/message/${chatbotId}/session/${sessionId}`
    );
    return response;
};

const ChatbotPreviewPage = () => {
    const { chatbotStyles, isLoadingChatbotStyles } =
        useGetChatbotStyleFromStyling();

    return (
        <InsureData
            data={chatbotStyles?.data}
            loading={isLoadingChatbotStyles}
            loadingElement={
                <div className={"center h-full"}>
                    <RingSpinnerIcon className={"size-14"} />
                </div>
            }
        >
            {(theme) => (
                <PreviewProvider chatbotCustomization={theme}>
                    <div className={"px-8 pt-4"}>
                        <PageHeader
                            title={"Preview Chatbot"}
                            description={"You can test out your chatbot here!"}
                        />
                    </div>
                    <div className={"center mx-auto h-full w-[35vw]"}>
                        <PreviewChatbotPage>
                            <ChatbotPreviewHeader />
                            <PreviewChatbotMessagesSection />
                        </PreviewChatbotPage>
                    </div>
                </PreviewProvider>
            )}
        </InsureData>
    );
};

export default ChatbotPreviewPage;
export const ErrorBoundary = () => <GeneralErrorBoundary />;
