import {
    type ConversationOptions,
    type ConversationType,
    useGetConversationList,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/resources";
import { type FC, useEffect } from "react";
import { NavLink, useNavigate, useParams } from "react-router";
import Avatar from "~/components/avatar";
import { cn } from "~/utils";
import ConversationListLoading from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/conversation-list-loading";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import Pagination from "~/components/pagination";
import SearchBox from "~/components/search-box";
import { serializeQueryParams } from "r3-utils/utils";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useSearchParamsState } from "r3-utils/hooks";

const ConversationList: FC<{ searchParams: ConversationOptions }> = ({
    searchParams,
}) => {
    const navigate = useNavigate();
    const { conversationId } = useParams();
    const queryParams = serializeQueryParams({ ...searchParams });

    const { conversationList, isLoadingConversations } =
        useGetConversationList(searchParams);

    useEffect(() => {
        if (conversationList?.data.length && !conversationId) {
            navigate(`${conversationList?.data[0].sessionId}?${queryParams}`, {
                replace: true,
            });
        }
    }, [conversationList?.data]);

    const EmptyState = useEmptyState({
        illustration: "/images/empty-chat.png",
        illustrationClassName: "h-24 w-auto",
        noDataText: `There are no conversations at the moment.`,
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
                {(conversations) => (
                    <div
                        className={
                            "flex h-full flex-col overflow-y-scroll pt-4"
                        }
                    >
                        {conversations.map((conversation) => (
                            <ConversationCard
                                key={conversation.sessionId}
                                {...conversation}
                            />
                        ))}
                        <EmptyState className={"px-2"} />
                        <div className={"p-4"}>
                            <Pagination
                                displaySize={2}
                                currentPage={Number(searchParams.page) || 1}
                                totalPages={
                                    conversationList?.pagination.total || 1
                                }
                            />
                        </div>
                    </div>
                )}
            </InsureData>
        </div>
    );
};

export default ConversationList;

export const ErrorBoundary = () => <GeneralErrorBoundary />;

export const ConversationCard: FC<ConversationType> = (conversation) => {
    const [searchParams] = useSearchParamsState();
    const queryParams = serializeQueryParams({ ...searchParams });

    return (
        <NavLink
            key={conversation.id}
            to={`${conversation.sessionId}?${queryParams}`}
            className={({ isActive }) =>
                cn(
                    "hover:bg-secondary-50 flex flex-shrink-0 cursor-pointer items-start gap-2 p-4",
                    isActive ? "bg-secondary-50" : ""
                )
            }
        >
            <div className={"relative"}>
                <Avatar name={"John Doe"} size={32} />
            </div>
            <div className={"flex flex-col gap-2"}>
                <div className={"flex flex-col"}>
                    <h1 className={"w-40 truncate text-sm font-bold"}>
                        {conversation.title ||
                            `New Chat - ${conversation.lastUpdate}`}
                    </h1>
                    <p className={"line-clamp-1 text-xs overflow-ellipsis"}>
                        {conversation.lastMessage}
                    </p>
                </div>
                <div>
                    <p className={"text-xs"}>{conversation.lastUpdate}</p>
                </div>
            </div>
        </NavLink>
    );
};
