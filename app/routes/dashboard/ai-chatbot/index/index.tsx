import { Link, useNavigate } from "react-router";
import { AddIcon } from "~/components/icons";
import Card from "~/components/card";
import CardListItem from "~/routes/dashboard/ai-chatbot/index/card-list-item";
import ChatbotListLoading from "~/routes/dashboard/ai-chatbot/index/chatbot-list-loading";
import InsureData from "~/components/insure-data";
import Navbar from "~/routes/dashboard/ai-chatbot/layouts/navbar";
import PageHeader from "~/components/page-header";
import { useAppContext } from "~/providers/app-provider";
import { useEffect } from "react";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useGetChatbotList } from "~/routes/dashboard/ai-chatbot/resources";

const AIChatbots = () => {
    const navigate = useNavigate();
    const { chatbotList, isLoadingChatbots } = useGetChatbotList();
    const { authUser } = useAppContext();

    const EmptyState = useEmptyState({
        ctaLabel: "Create a Chatbot",
        ctaLink: "new",
        illustration: "/images/chatbot.png",
        noDataText: `Start by creating your first chatbot to engage users, automate conversations, or streamline support.`,
        noDataTitle: "No Chatbot Yet!",
        shouldShow: !chatbotList?.data?.length && !isLoadingChatbots,
    });

    useEffect(() => {
        if (chatbotList && chatbotList.data.length == 0) {
            navigate("/dashboard/ai-chatbot/landing", { replace: true });
        }
    }, [chatbotList]);

    return (
        <>
            {/*<OnboardingModal isOpen={showModal} onClose={handleCloseModal} />*/}
            {authUser && <Navbar user={authUser} />}
            <section className={"px-8 py-4"}>
                <PageHeader title={"AI ChatBot Assistants"} description={""} />
                <div
                    className={
                        "no-scrollbar grid max-h-[90vh] grid-cols-4 gap-4 overflow-y-scroll py-8 2xl:grid-cols-5"
                    }
                >
                    {!isLoadingChatbots &&
                        chatbotList?.data &&
                        chatbotList?.data?.length > 0 && (
                            <Link to={"new"}>
                                <Card className="hover:shadow-secondary-400/50 hover:border-secondary-500 relative flex aspect-video transform flex-col items-center justify-around space-y-4 rounded-lg p-4 transition-all duration-300 ease-in-out hover:scale-[1] hover:shadow-md">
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
