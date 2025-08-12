import ConversationList from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/conversation-list";
import { type ConversationOptions } from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/resources";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { Outlet } from "react-router";
import { Tab } from "@headlessui/react";
import { useSearchParamsState } from "r3-utils/hooks";

const conversationTabs: { label: string; value: "chatbubble" | "whatsapp" }[] =
    [
        { label: "Chat Bubble", value: "chatbubble" },
        { label: "Whatsapp", value: "whatsapp" },
    ];

const ConversationsLayout = () => {
    const [searchParams, setSearchParams] =
        useSearchParamsState<ConversationOptions>({
            session_type: "chatbubble",
        });

    return (
        <section className="grid h-full grid-cols-4 overflow-hidden">
            <div
                className={
                    "flex h-full flex-col overflow-hidden border-r border-gray-200"
                }
            >
                <h1 className={"flex-shrink-0 p-4 text-lg font-medium"}>
                    Assigned to me
                </h1>

                <Tab.Group
                    as={"div"}
                    className={"flex h-full flex-col overflow-hidden"}
                >
                    <Tab.List
                        className={"flex w-full border-b border-gray-200"}
                    >
                        {conversationTabs.map(({ label, value }) => (
                            <Tab
                                key={value}
                                value={value}
                                onClick={() =>
                                    setSearchParams({ session_type: value })
                                }
                                className={({ selected }) =>
                                    ` ${
                                        selected
                                            ? "border-b border-black outline-none"
                                            : "text-gray-600 hover:text-gray-400"
                                    } flex-1 cursor-pointer px-4 py-2 text-sm font-medium`
                                }
                            >
                                {label}
                            </Tab>
                        ))}
                    </Tab.List>
                    <Tab.Panels
                        className={
                            "flex h-full flex-1 flex-col overflow-hidden"
                        }
                    >
                        <ConversationList searchParams={searchParams} />
                    </Tab.Panels>
                </Tab.Group>
            </div>
            <div
                className={
                    "no-scrollbar col-span-3 flex h-full flex-col overflow-hidden"
                }
            >
                <Outlet />
            </div>
        </section>
    );
};

export default ConversationsLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
