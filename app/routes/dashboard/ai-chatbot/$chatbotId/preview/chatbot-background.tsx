import { type FC, type ReactNode } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { getContrastingTextColor } from "~/utils/color-util";
import { usePreviewContext } from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/preview-context";

const PreviewChatbotPage: FC<{ children: ReactNode }> = ({ children }) => {
    const { chatbotCustomization } = usePreviewContext();
    const { coloursThemes } = chatbotCustomization || {};

    const defaultBrandColor = "#52DD69";
    const defaultBotMessageBackground = "#44e45166";
    const defaultUserMessageBackground = "#121212";
    const actualBotMessageBackgroundColor =
        coloursThemes?.botMessageBackground || defaultBotMessageBackground;
    const actualUserMessageBackgroundColor =
        coloursThemes?.userMessageBackground || defaultUserMessageBackground;

    const actualBrandColor = coloursThemes?.brandColor || defaultBrandColor;

    const defaultMessageTextColor = getContrastingTextColor(actualBrandColor);

    return (
        <div
            className={
                "my-2 flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/30 bg-white/20 p-3 backdrop-blur-sm"
            }
        >
            <div
                className={
                    "relative flex h-full flex-col overflow-hidden rounded-2xl bg-[#21292F] px-1 pt-4 pb-1"
                }
            >
                <figure
                    style={{ backgroundColor: actualBrandColor }}
                    className="bg-secondary-500 absolute -top-14 -right-1/3 z-0 size-[28rem] rotate-45 rounded-full blur-3xl"
                ></figure>
                <figure
                    style={{
                        backgroundImage: `linear-gradient(90deg, ${actualUserMessageBackgroundColor}, ${actualBotMessageBackgroundColor})`,
                    }}
                    className="from-secondary-500 absolute -bottom-60 -left-60 z-0 size-[44rem] rounded-full bg-gradient-to-b to-[#F5841F] blur-3xl"
                ></figure>
                {children}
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

export default PreviewChatbotPage;
