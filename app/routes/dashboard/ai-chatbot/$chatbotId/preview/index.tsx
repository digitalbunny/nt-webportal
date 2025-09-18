import { type ActionFunctionArgs, redirect } from "react-router";
import {
    ApiRequest,
    HttpClientType,
    TokenRequirement,
} from "~/utils/api-request/api-request.server";
import ChatbotPreviewHeader from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/chatbot-header";
import InsureData from "~/components/insure-data";
import PageHeader from "~/components/page-header";
import { parseSearchParams } from "r3-utils/utils";
import PreviewChatbotMessagesSection from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/chatbot-messages";
import PreviewChatbotPage from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/chatbot-background";
import PreviewProvider from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/preview-context";
import { RingSpinnerIcon } from "~/components/icons";
import { useGetChatbotStyleFromCustomization } from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/resources";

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

    if (response) return redirect(`/chat/${chatbotId}`);
};

const ChatbotPreviewPage = () => {
    const { chatbotStyles, isLoadingChatbotStyles } =
        useGetChatbotStyleFromCustomization();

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
                    <div className={"px-8 py-4"}>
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
