import { Link, type LoaderFunctionArgs, useLoaderData } from "react-router";
import React, { useEffect, useState } from "react";
import { AddIcon } from "~/components/icons";
import { auth } from "~/utils/singletons";
import Card from "~/components/card";
import CardListItem from "~/routes/dashboard/ai-chatbot/index/card-list-item";
import ChatbotListLoading from "~/routes/dashboard/ai-chatbot/index/chatbot-list-loading";
import InsureData from "~/components/insure-data";
import Navbar from "~/routes/dashboard/ai-chatbot/layouts/navbar";
import OnboardingModal from "~/routes/dashboard/ai-chatbot/index/onboarding-modal";
import PageHeader from "~/components/page-header";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useGetChatbotList } from "~/routes/dashboard/ai-chatbot/resources";

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const user = await auth.requireUserOrRedirect(request);
    return { request, user };
};

const AIChatbots = () => {
    const [showModal, setShowModal] = useState(false);
    const { chatbotList, isLoadingChatbots } = useGetChatbotList();

    useEffect(() => {
        // const hasSeen = localStorage.getItem("hasSeenAIChatbotsIntro");
        // if (!hasSeen) {
        //   setShowModal(true);
        // }
        setShowModal(true);
    }, []);

    const handleCloseModal = () => {
        // localStorage.setItem("hasSeenAIChatbotsIntro", "true");
        setShowModal(false);
    };

    const EmptyState = useEmptyState({
        ctaLabel: "Create a Chatbot",
        ctaLink: "new",
        illustration: "/images/chatbot.png",
        noDataText: `Start by creating your first chatbot to engage users, automate conversations, or streamline support.`,
        noDataTitle: "No Chatbot Yet!",
        shouldShow: !chatbotList?.data?.length && !isLoadingChatbots,
    });

    const { user } = useLoaderData<typeof loader>();

    return (
        <>
            <OnboardingModal isOpen={showModal} onClose={handleCloseModal} />
            <Navbar user={user} />
            <section className={"px-8 py-4"}>
                <PageHeader title={"AI ChatBot Assistants"} description={""} />
                <div
                    className={
                        "no-scrollbar grid max-h-[85vh] grid-cols-4 gap-4 overflow-y-scroll py-8 2xl:grid-cols-5"
                    }
                >
                    {!isLoadingChatbots &&
                        chatbotList?.data &&
                        chatbotList?.data?.length > 0 && (
                            <Link to={"new"}>
                                <Card className="hover:shadow-secondary-400/50 hover:border-secondary-500 relative flex h-32 transform flex-col items-center justify-around space-y-4 rounded-lg p-4 transition-all duration-300 ease-in-out hover:scale-[1] hover:shadow-md">
                                    <AddIcon />
                                    <h1 className="text-sm font-light">
                                        Create New AI Chatbot
                                    </h1>
                                </Card>
                            </Link>
                        )}
                    <InsureData
                        data={chatbotList?.data}
                        loading={isLoadingChatbots}
                        loadingElement={<ChatbotListLoading />}
                    >
                        {(chatbots) =>
                            chatbots.map((chatbot) => (
                                <CardListItem
                                    {...chatbot}
                                    key={chatbot.chatbotId}
                                />
                            ))
                        }
                    </InsureData>
                </div>
                <EmptyState />
            </section>
        </>
    );
};

export default AIChatbots;
