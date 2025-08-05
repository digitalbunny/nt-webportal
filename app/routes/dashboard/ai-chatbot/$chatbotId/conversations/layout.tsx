import ConversationList from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/conversation-list";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { Outlet } from "react-router";
import { Tab } from "@headlessui/react";
import { useGetConversationList } from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/resources";
import { useGetWhatsappConversationList } from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/resources/whatsapp";

const ConversationsLayout = () => {
    const { conversationList, isLoadingConversations } =
        useGetConversationList();
    const { whatsappConversationList, isLoadingWhatsappConversations } =
        useGetWhatsappConversationList();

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
                        {["chat-bubble", "whatsapp"].map((item) => (
                            <Tab
                                key={item}
                                className={({ selected }) =>
                                    ` ${
                                        selected
                                            ? "border-b border-black outline-none"
                                            : "text-gray-600 hover:text-gray-400"
                                    } flex-1 cursor-pointer px-4 py-2 text-sm font-medium`
                                }
                            >
                                {item}
                            </Tab>
                        ))}
                    </Tab.List>
                    <Tab.Panels
                        className={
                            "flex h-full flex-1 flex-col overflow-hidden"
                        }
                    >
                        <Tab.Panel
                            className={"flex h-full flex-col overflow-hidden"}
                        >
                            <ConversationList
                                conversations={conversationList?.data ?? []}
                                isLoading={isLoadingConversations}
                            />
                        </Tab.Panel>
                        <Tab.Panel
                            className={"flex h-full flex-col overflow-hidden"}
                        >
                            <ConversationList
                                conversations={
                                    whatsappConversationList?.data ?? []
                                }
                                isLoading={isLoadingWhatsappConversations}
                            />
                        </Tab.Panel>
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
