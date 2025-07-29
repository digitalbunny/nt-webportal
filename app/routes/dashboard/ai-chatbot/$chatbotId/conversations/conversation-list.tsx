import { NavLink, useNavigate, useParams } from "react-router";
import React, { useEffect } from "react";
import Avatar from "~/components/avatar";
import { cn } from "~/utils";
import ConversationListLoading from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/conversation-list-loading";
import type { ConversationType } from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/resources";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import { MessageIcon2 } from "~/components/icons";
import SearchBox from "~/components/search-box";
import { useEmptyState } from "~/hooks/useEmptyState";

interface ConversationProps {
    conversations: ConversationType[];
    isLoading: boolean;
}

const ConversationList = ({
    conversations = [],
    isLoading,
}: ConversationProps) => {
    const navigate = useNavigate();
    const { conversationId } = useParams();

    useEffect(() => {
        if (conversations.length && !conversationId) {
            navigate(String(conversations[0].sessionId), { replace: true });
        }
    }, [conversations]);

    const EmptyState = useEmptyState({
        illustration: MessageIcon2,
        noDataText: `There are no conversations at the moment.`,
        noDataTitle: "No Conversations Available!",
        shouldShow: !conversations?.length && !isLoading,
    });

    return (
        <>
            <div className={"flex h-full flex-col gap-4"}>
                <div
                    className={
                        "flex justify-around border-y border-gray-200 py-4"
                    }
                ></div>
                <div className={"flex min-h-0 flex-1 flex-col gap-4"}>
                    <div className={"flex-shrink-0 px-2"}>
                        <SearchBox
                            className={"rounded-lg"}
                            wrapperClass={"w-full"}
                        />
                    </div>
                    <InsureData
                        data={conversations}
                        loading={isLoading}
                        loadingElement={<ConversationListLoading />}
                    >
                        {(conversationList) => (
                            <div
                                className={
                                    "flex h-[80vh] flex-col overflow-y-scroll pb-16"
                                }
                            >
                                {conversationList.map((conversation) => (
                                    <NavLink
                                        key={conversation.id}
                                        to={conversation.sessionId}
                                        className={({ isActive }) =>
                                            cn(
                                                "hover:bg-secondary-50 flex flex-shrink-0 cursor-pointer items-start gap-2 p-4",
                                                isActive
                                                    ? "bg-secondary-50"
                                                    : ""
                                            )
                                        }
                                    >
                                        <div className={"relative"}>
                                            {/*<div*/}
                                            {/*  className={*/}
                                            {/*    "bg-secondary-500 absolute top-1 -left-0.5 size-3 rounded-full border border-gray-200"*/}
                                            {/*  }*/}
                                            {/*/>*/}
                                            <Avatar
                                                name={"John Doe"}
                                                size={44}
                                            />
                                            {/*<div*/}
                                            {/*  className={`bg-[url(${conversation.countryFlag})] absolute right-0.5 -bottom-0.5 size-4 rounded-full border border-gray-200`}*/}
                                            {/*/>*/}
                                        </div>
                                        <div className={"flex flex-col gap-2"}>
                                            <div className={"flex flex-col"}>
                                                <h1
                                                    className={
                                                        "text-sm font-bold"
                                                    }
                                                >
                                                    {conversation.sessionId}
                                                </h1>
                                                <p
                                                    className={
                                                        "line-clamp-1 text-xs overflow-ellipsis"
                                                    }
                                                >
                                                    {conversation.lastMessage}
                                                </p>
                                            </div>
                                            <div>
                                                <p className={"text-xs"}>
                                                    {conversation.lastUpdate}
                                                </p>
                                            </div>
                                        </div>
                                    </NavLink>
                                ))}
                                <EmptyState className={"px-2"} />
                            </div>
                        )}
                    </InsureData>
                </div>
            </div>
        </>
    );
};

export default ConversationList;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
