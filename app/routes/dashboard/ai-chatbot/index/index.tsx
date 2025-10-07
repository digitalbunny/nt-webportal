import { Link, useNavigate } from "react-router";
import { PlusIcon } from "~/components/icons";

import Card from "~/components/card";
import CardListItem from "~/routes/dashboard/ai-chatbot/index/card-list-item";
import ChatbotListLoading from "~/routes/dashboard/ai-chatbot/index/chatbot-list-loading";
import { cn } from "~/utils";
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
                                <Card
                                    className={cn(
                                        "bg-secondary-600 min-h-40 rounded-2xl px-4 text-white md:min-h-full",
                                        "flex flex-col items-center justify-center gap-2"
                                    )}
                                >
                                    {/* <AddIcon /> */}
                                    <div className="shadow-primary-50 flex size-7 items-center justify-center rounded-full bg-white">
                                        <PlusIcon className="text-secondary-600 size-4.5" />
                                    </div>
                                    <h1 className="text-sm font-medium">
                                        Create AI Chatbot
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

                {/* TODO: Featured articles will added */}
                {/* <div className={"space-y-8"}>
                    <h2 className={"text-lg font-semibold"}>Get Started</h2>
                    <div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"}>
                        {
                            [...Array(4)].map((_, index) => (
                                <div className={"bg-white border border-[#E0EDE2] rounded-xl overflow-hidden p-3 space-y-4"} key={index}>
                                    <img 
                                        src="https://ipf-website.s3.eu-west-3.amazonaws.com/notify-web/crm-02.png" 
                                        alt="article"
                                        className="rounded-lg h-48 w-full object-cover"
                                    />
                                    <div className="border-primary-700 text-primary-700 w-fit rounded-full border px-4 py-1 text-xs font-medium">CRM</div>
                                </div>
                            ))
                        }
                    </div>
                </div> */}
            </section>
        </>
    );
};

export default AIChatbots;
