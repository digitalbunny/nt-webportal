import { FormProvider, useForm } from "react-hook-form";
import ChatbotInput from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/chatbot-input";
import { cn } from "~/utils/cn";
import dayjs from "dayjs";
import { generateSessionId } from "~/utils/generate-session";
import { getContrastingTextColor } from "~/utils/color-util";
import MessageCard from "~/components/cards/message-card";
import MessagesSection from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/messages-section";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { usePreviewContext } from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/preview-context";
import { useSubmitData } from "r3-utils/hooks";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const PreviewChatbotMessagesSection = () => {
    const {
        chatbotCustomization,
        customThemes,
        session,
        setAddedMessage,
        setSession,
        playSound,
    } = usePreviewContext();
    const { welcomeMessage, defaultQuestions } = chatbotCustomization || {};
    const { botMessageBackground, brandColor } = customThemes;
    const formMethods = useForm<{ message: string }>({
        resolver: zodResolver(
            z.object({ message: NoneEmptyStringSchema("message") })
        ),
    });

    const submit = useSubmitData();
    const onSubmit = async (formValues: { message: string }) => {
        let currentSessionId = session;

        if (!currentSessionId) {
            currentSessionId = await generateSessionId();
            setSession(currentSessionId);
        }

        playSound("/send.mp3");

        setAddedMessage({
            content: formValues.message,
            id: "sending",
            sender: "user",
            senderType: "user",
            timestamp: dayjs().format(),
        });

        formMethods.reset();

        await submit(formValues, {
            method: "POST",
        });
    };

    return (
        <FormProvider {...formMethods}>
            <form
                onSubmit={formMethods.handleSubmit(onSubmit)}
                className={
                    "relative z-10 flex h-[60vh] flex-col items-center justify-end rounded-2xl bg-white px-2 pb-4"
                }
            >
                <div className={"mb-4 flex w-full justify-start"}>
                    <MessageCard
                        text={
                            welcomeMessage ||
                            "Hello👋, How can I assist you today"
                        }
                        textClassName={`text-xs border-none`}
                        style={{
                            backgroundColor: botMessageBackground,
                            color: getContrastingTextColor(
                                botMessageBackground!
                            ),
                        }}
                        className={"max-w-[250px]"}
                    >
                        <div className="flex items-center justify-start gap-2">
                            <span className={"text-xs"}>09:28 AM</span>
                        </div>
                    </MessageCard>
                </div>
                {session && <MessagesSection session={session} />}

                <div className={"mb-4 flex w-full justify-end"}>
                    <div
                        className={"mb-4 flex w-full flex-col items-end gap-2"}
                    >
                        {defaultQuestions?.map((message, index) => (
                            <button
                                type={"button"}
                                onClick={() =>
                                    formMethods.setValue("message", message)
                                }
                                key={index}
                                className={cn(
                                    "max-w-[250px] cursor-pointer rounded-xl border p-2 text-xs opacity-70",
                                    "hover:opacity-100"
                                )}
                                style={{
                                    borderColor: brandColor,
                                    color: brandColor,
                                }}
                            >
                                {message}
                            </button>
                        ))}
                    </div>
                </div>
                <ChatbotInput onSubmit={onSubmit} />
                <div className={"flex items-center gap-2"}>
                    <div className={"text-sm text-zinc-400"}>Powered By</div>
                    <img src={"/images/notify-logo-0.svg"} width={50} />
                </div>
            </form>
        </FormProvider>
    );
};

export default PreviewChatbotMessagesSection;
