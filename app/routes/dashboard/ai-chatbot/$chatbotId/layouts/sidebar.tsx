import {
    aiMenu,
    settingsMenu,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/layouts/side-menu-list";
import { ArrowLeftIcon, PlusIcon } from "~/components/icons";
import { useNavigate, useParams } from "react-router";
import IconButton from "~/components/buttons/icon-button";
import InsureData from "~/components/insure-data";
import LinkButton from "~/components/buttons/link-button";
import MenuBlock from "~/routes/dashboard/ai-chatbot/$chatbotId/layouts/menu/menu-block";
import NavMenu from "~/routes/dashboard/ai-chatbot/$chatbotId/layouts/menu/nav-menu";
import { SkeletonLoader } from "~/components/loaders";
import { useGetChatbotDetails } from "~/routes/dashboard/ai-chatbot/$chatbotId/resources";

const Sidebar = () => {
    const { chatbotId } = useParams();
    const navigate = useNavigate();
    const { chatbotDetails, isLoadingChatbotDetails } = useGetChatbotDetails();

    const handleNavigateBack = () => {
        navigate("/dashboard/ai-chatbot");
    };

    return (
        <aside className="flex h-screen flex-col justify-between overflow-y-scroll md:w-1/5 xl:w-64">
            <div className="">
                <section className={"flex items-center gap-2 px-6 py-5"}>
                    <IconButton
                        icon={<ArrowLeftIcon />}
                        onClick={handleNavigateBack}
                    />
                    <InsureData
                        data={chatbotDetails?.data}
                        loading={isLoadingChatbotDetails}
                        loadingElement={
                            <SkeletonLoader className={"h-6 w-32"} />
                        }
                    >
                        {(chatbot) => (
                            <h1 className={"text-xl font-semibold"}>
                                {chatbot.chatbot_name}
                            </h1>
                        )}
                    </InsureData>
                </section>
                <section className="mb-12 px-6">
                    <LinkButton
                        href="/dashboard/ai-chatbot/new"
                        intent={"ghost"}
                        className="text-md w-full bg-transparent py-2 hover:bg-transparent"
                        leftIcon={<PlusIcon className="size-5" />}
                    >
                        Create New
                    </LinkButton>
                </section>
                <section className="space-y-8">
                    <MenuBlock>
                        <MenuBlock.Header text="Menu" />

                        <div className="space-y-2 pl-6">
                            {aiMenu(chatbotId!).map((menu, index) => (
                                <NavMenu
                                    {...menu}
                                    key={index}
                                    intent={"primary"}
                                />
                            ))}
                        </div>
                    </MenuBlock>
                    <MenuBlock>
                        <MenuBlock.Header text="Settings" />
                        <div className="space-y-2 pl-6">
                            {settingsMenu(chatbotId!).map((menu, index) => (
                                <NavMenu {...menu} key={index} />
                            ))}
                        </div>
                    </MenuBlock>
                </section>
            </div>
        </aside>
    );
};

export default Sidebar;
