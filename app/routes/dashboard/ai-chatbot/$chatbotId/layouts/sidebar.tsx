import {
    aiMenu,
    settingsMenu,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/layouts/side-menu-list";
import { useNavigate, useParams } from "react-router";
import { ArrowLeftIcon } from "~/components/icons";
import { ChatbotSelection } from "~/routes/dashboard/ai-chatbot/$chatbotId/layouts/select-chatbot";
import Hide from "~/components/hide";
import IconButton from "~/components/buttons/icon-button";
import MenuBlock from "~/routes/dashboard/ai-chatbot/$chatbotId/layouts/menu/menu-block";
import NavMenu from "~/routes/dashboard/ai-chatbot/$chatbotId/layouts/menu/nav-menu";

const Sidebar = () => {
    const { chatbotId } = useParams();
    const navigate = useNavigate();

    const handleNavigateBack = () => {
        navigate("/dashboard/ai-chatbot");
    };

    return (
        <aside className="flex h-screen flex-col justify-between overflow-y-scroll md:w-1/5 xl:w-60">
            <div className="">
                <section className={"flex items-center gap-2 px-6 py-5"}>
                    <IconButton
                        icon={<ArrowLeftIcon />}
                        onClick={handleNavigateBack}
                    />
                    <p className={"text-sm"}>Back to Chatbot List</p>
                    <Hide>
                        <ChatbotSelection />
                    </Hide>
                </section>
                <section className="space-y-8">
                    <MenuBlock>
                        <div className="space-y-2 px-6">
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
                        <div className="space-y-2 px-6">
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
