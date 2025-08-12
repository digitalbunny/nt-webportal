import { useNavigate, useParams } from "react-router";
import { ConversationCard } from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/conversation-list";
import ConversationListLoading from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/conversation-list-loading";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import { MessageIcon2 } from "~/components/icons";
import SearchBox from "~/components/search-box";
import { useEffect } from "react";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useGetWBConversationList } from "~/routes/dashboard/whatsapp-business/$businessId/conversations/resources";

const WBConversationList = () => {
    const navigate = useNavigate();
    const { conversationId } = useParams();

    const { conversationList, isLoadingConversations } =
        useGetWBConversationList();

    useEffect(() => {
        if (conversationList?.data.length && !conversationId) {
            navigate(String(conversationList?.data[0].sessionId), {
                replace: true,
            });
        }
    }, [conversationList?.data]);

    const EmptyState = useEmptyState({
        illustration: MessageIcon2,
        noDataText: `There are no whatsapp conversations at the moment.`,
        noDataTitle: "No Conversations Available!",
        shouldShow: !conversationList?.data.length && !isLoadingConversations,
    });

    return (
        <div className={"flex h-full flex-col overflow-y-scroll pt-4"}>
            <div className={"flex-shrink-0 px-2"}>
                <SearchBox className={"rounded-lg"} wrapperClass={"w-full"} />
            </div>
            <InsureData
                data={conversationList?.data}
                loading={isLoadingConversations}
                loadingElement={<ConversationListLoading />}
            >
                {(conversationList) => (
                    <div
                        className={
                            "flex h-full flex-col overflow-y-scroll pt-4"
                        }
                    >
                        {conversationList.map((conversation) => (
                            <ConversationCard
                                key={conversation.sessionId}
                                {...conversation}
                            />
                        ))}
                        <EmptyState className={"px-2"} />
                    </div>
                )}
            </InsureData>
        </div>
    );
};

export default WBConversationList;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
