import ConversationList from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/conversation-list";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { Outlet } from "react-router";
import { useGetConversationList } from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/resources";

const ConversationsLayout = () => {
    const { conversationList, isLoadingConversations } =
        useGetConversationList();

    return (
        <section className="h-full overflow-hidden">
            <div className="grid h-full grid-cols-4 overflow-hidden">
                <div
                    className={"flex h-full flex-col border-r border-gray-200"}
                >
                    <h1
                        className={
                            "flex-shrink-0 px-4 py-4 text-lg font-medium"
                        }
                    >
                        Assigned to me
                    </h1>
                    <ConversationList
                        conversations={conversationList?.data ?? []}
                        isLoading={isLoadingConversations}
                    />
                </div>
                <div
                    className={
                        "no-scrollbar col-span-3 h-screen overflow-hidden"
                    }
                >
                    <Outlet />
                </div>
            </div>
        </section>
    );
};

export default ConversationsLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
