import { ArrowPathIcon, MinusIcon } from "@heroicons/react/24/outline";
import { usePreviewContext } from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/preview-context";

const ChatbotPreviewHeader = () => {
    const { chatbotCustomization } = usePreviewContext();
    const { chatbotName, logoUrl } = chatbotCustomization || {};

    return (
        <div
            className={
                "relative z-10 flex items-center justify-between px-4 pb-4"
            }
        >
            <div className={"flex items-center gap-2"}>
                <img
                    src={logoUrl}
                    alt={"notify-logo"}
                    className={"max-h-12 w-16 object-contain object-center"}
                />
                <div className={"flex flex-col text-white"}>
                    <h1 className={"font-semibold"}>
                        {chatbotName ?? "AI Chatbot"}
                    </h1>
                    <p className={"flex items-center gap-2 text-xs"}>
                        <span>
                            <div
                                className={
                                    "bg-secondary-600 size-2 rounded-full"
                                }
                            />
                        </span>{" "}
                        Online
                    </p>
                </div>
            </div>
            <div className={"flex items-center gap-2"}>
                <div className={"rounded-full bg-white/30 p-2"}>
                    <ArrowPathIcon className={"size-5"} />
                </div>
                <div className={"rounded-full bg-white/30 p-2"}>
                    <MinusIcon className={"size-5"} />
                </div>
            </div>
        </div>
    );
};

export default ChatbotPreviewHeader;
