import {
    ChevronDownIcon,
    FaceSmileIcon,
    MinusIcon,
} from "@heroicons/react/24/outline";
import {
    ImageIcon,
    NotifySingleLogo,
    SendMessageIcon,
} from "~/components/icons";
import { cn } from "~/utils/cn";
import type { CustomizeChatbotFormType } from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/manage-customize-chatbot-form";
import { getContrastingTextColor } from "~/utils/color-util";
import { Link } from "react-router";
import MessageCard from "~/components/cards/message-card";
import { useFormContext } from "react-hook-form";

const ChatUi = () => {
    const { watch } = useFormContext<CustomizeChatbotFormType>();

    const [
        chatbotName,
        brandColor,
        botMessageBackground,
        userMessageBackground,
        defaultQuestions,
        welcomeMessage,
        logoUrl,
    ] = watch([
        "chatbotName",
        "brandColor",
        "botMessageBackground",
        "userMessageBackground",
        "defaultQuestions",
        "welcomeMessage",
        "logoUrl",
    ]);

    const defaultBrandColor = "#52DD69";
    const defaultBotMessageBackground = "#44e45166";
    const defaultUserMessageBackground = "#121212";
    const defaultWelcomeMessage = "Hello👋, How can I assist you today";
    const defaultMessages = [
        "Learn About Notify Africa",
        "Subscribe to our services",
        "Check pricing",
        "Get technical support",
    ];
    const defaultLogoUrl = "/images/notify-message.png";

    const actualBotMessageBackgroundColor =
        botMessageBackground || defaultBotMessageBackground;
    const actualUserMessageBackgroundColor =
        userMessageBackground || defaultUserMessageBackground;

    const actualBrandColor = brandColor || defaultBrandColor;

    const defaultMessageTextColor = getContrastingTextColor(actualBrandColor);
    const actualDefaultQuestions = defaultQuestions || defaultMessages;

    const actualWelcomeMessage = welcomeMessage || defaultWelcomeMessage;
    const actualLogoUrl = logoUrl || defaultLogoUrl;

    return (
        <div className={"w-full rounded-2xl bg-gray-200 px-4 pt-8 pb-4"}>
            <div
                className={
                    "relative overflow-hidden rounded-2xl bg-[#21292F] px-1 pt-4 pb-1"
                }
            >
                <figure
                    style={{ backgroundColor: actualBrandColor }}
                    className="bg-secondary-500 absolute -top-14 -right-1/3 z-0 size-[28rem] rotate-45 rounded-full blur-3xl"
                ></figure>
                <figure
                    style={{
                        backgroundImage: `linear-gradient(90deg, ${userMessageBackground}, ${botMessageBackground})`,
                    }}
                    className="from-secondary-500 absolute -bottom-60 -left-60 z-0 size-[44rem] rounded-full bg-gradient-to-b to-[#F5841F] blur-3xl"
                ></figure>
                <div
                    className={
                        "relative z-10 flex items-center justify-between px-4 pb-4"
                    }
                >
                    <div className={"flex items-center gap-2"}>
                        <div
                            className={
                                "flex h-12 w-12 items-center justify-center overflow-clip rounded-full bg-white p-2"
                            }
                        >
                            <img
                                src={actualLogoUrl}
                                alt={"notify-logo"}
                                className={"object-contain object-center"}
                            />
                        </div>
                        <div className={"flex flex-col text-white"}>
                            <h1 className={"font-semibold"}>
                                {chatbotName ?? "AI Chatbot"}
                            </h1>
                        </div>
                    </div>
                    <div className={"flex items-center gap-2"}>
                        <div className={"rounded-full bg-white/30 p-2"}>
                            <MinusIcon className={"size-5"} />
                        </div>
                    </div>
                </div>
                <div
                    className={
                        "relative z-10 flex h-[60vh] flex-col items-center justify-end rounded-2xl bg-white px-2 pb-4"
                    }
                >
                    <div className={"mb-4 flex w-full justify-start"}>
                        <MessageCard
                            text={actualWelcomeMessage}
                            textClassName={`text-xs border-none`}
                            style={{
                                backgroundColor:
                                    actualBotMessageBackgroundColor,
                                color: getContrastingTextColor(
                                    actualBotMessageBackgroundColor
                                ),
                            }}
                            className={"max-w-[250px]"}
                        >
                            <div className="flex items-center justify-start gap-2">
                                <span className={"text-xs"}>09:28 AM</span>
                            </div>
                        </MessageCard>
                    </div>
                    <div className={"z-10 mb-4 flex w-full justify-end"}>
                        <MessageCard
                            text={"Hello"}
                            textClassName={`text-xs bg-transparent`}
                            style={{
                                backgroundColor:
                                    actualUserMessageBackgroundColor,
                                color: getContrastingTextColor(
                                    actualUserMessageBackgroundColor
                                ),
                            }}
                            reverse
                            className={"max-w-[250px] border-none"}
                        >
                            <div className="flex items-center justify-end gap-2">
                                <span className={"text-xs"}>09:28 AM</span>
                            </div>
                        </MessageCard>
                    </div>

                    <div
                        className={
                            "no-scrollbar mb-4 flex w-full items-end gap-2 overflow-x-scroll pt-4 pb-2"
                        }
                    >
                        {actualDefaultQuestions?.map((message, index) => (
                            <div
                                key={index}
                                className={cn(
                                    "rounded-xl border p-2 text-xs opacity-70",
                                    "cursor-pointer whitespace-nowrap hover:opacity-100"
                                )}
                                style={{
                                    borderColor: brandColor,
                                    color: brandColor,
                                }}
                            >
                                {message}
                            </div>
                        ))}
                    </div>
                    <div
                        className={
                            "mb-4 w-full rounded-xl border border-gray-200 p-2"
                        }
                    >
                        <div
                            className={"mb-4 flex items-center justify-between"}
                        >
                            <div className={"flex items-center"}>
                                <div className={"h-4 w-[1px] bg-black"} />
                                <p className={"text-xs text-zinc-300"}>
                                    Chat with our virtual assistant...
                                </p>
                            </div>
                            <div
                                style={{
                                    backgroundColor: brandColor,
                                    color: getContrastingTextColor(
                                        actualBrandColor
                                    ),
                                }}
                                className={"bg-primary-200 rounded-full p-2"}
                            >
                                <SendMessageIcon />
                            </div>
                        </div>
                        <div className={"flex items-center gap-2"}>
                            <div
                                className={
                                    "rounded-lg border border-gray-200 p-1"
                                }
                            >
                                <FaceSmileIcon
                                    className={"size-3 text-gray-500"}
                                />
                            </div>
                            <div
                                className={
                                    "rounded-lg border border-gray-200 p-1"
                                }
                            >
                                <ImageIcon className={"size-3 text-gray-500"} />
                            </div>
                        </div>
                    </div>
                    <div className={"flex items-center justify-center gap-1"}>
                        <div
                            className={
                                "text-[12px] tracking-tight text-zinc-400"
                            }
                        >
                            Powered by
                        </div>
                        <span>
                            <NotifySingleLogo
                                className={"text-secondary-600 h-4 w-4"}
                            />
                        </span>
                        <Link
                            to={"https://notify.africa"}
                            rel={"noreferrer"}
                            target={"_blank"}
                            className={"text-primary-800 text-xs font-bold"}
                        >
                            notify.africa
                        </Link>
                        <div
                            className={
                                "bg-primary-100 ml-1 rounded-full px-2 py-1 text-[9px] tracking-widest"
                            }
                        >
                            <span className={"text-primary-800 font-bold"}>
                                BETA
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div className={"mt-2 flex w-full justify-end"}>
                <div
                    className={`rounded-full p-2`}
                    style={{
                        backgroundColor: actualBrandColor,
                        color: defaultMessageTextColor,
                    }}
                >
                    <ChevronDownIcon className={"size-5"} />
                </div>
            </div>
        </div>
    );
};

export default ChatUi;
