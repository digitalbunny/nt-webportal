import {
    ApiRequest,
    HttpClientType,
    TokenRequirement,
} from "~/utils/api-request/api-request.server";
import { type ActionFunctionArgs } from "react-router";
import ChatbotPreviewHeader from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/chatbot-header";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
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

    return await apiRequest.post(`/message/${chatbotId}/session/${sessionId}`);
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
                    <div className={"relative h-full"}>
                        <div className="center absolute inset-0 z-0 flex size-full flex-col bg-gradient-to-b from-[#F3F6F8] via-[#F3F6F8]/40 to-[#F3F6F8]" />
                        <div
                            className={
                                "center z-10 mx-auto h-full w-[35vw] flex-col overflow-hidden"
                            }
                        >
                            <PreviewChatbotPage>
                                <ChatbotPreviewHeader />
                                <PreviewChatbotMessagesSection />
                            </PreviewChatbotPage>
                        </div>
                    </div>
                </PreviewProvider>
            )}
        </InsureData>
    );
};

export default ChatbotPreviewPage;
export const ErrorBoundary = () => <GeneralErrorBoundary />;
