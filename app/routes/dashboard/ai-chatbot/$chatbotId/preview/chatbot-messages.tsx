import { FormProvider, useForm } from "react-hook-form";
import { Link, useActionData, useParams } from "react-router";
import { useEffect, useState } from "react";
import ChatbotInput from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/chatbot-input";
import { cn } from "~/utils/cn";
import dayjs from "dayjs";
import { generateSessionId } from "~/utils/generate-session";
import MessagesSection from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/messages-section";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { NotifySingleLogo } from "~/components/icons";
import { usePreviewContext } from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/preview-context";
import { useSubmitData } from "r3-utils/hooks";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const PreviewChatbotMessagesSection = () => {
    const actionData = useActionData();
    const {
        chatbotCustomization,
        customThemes,
        session,
        setAddedMessage,
        setSession,
        playSound,
    } = usePreviewContext();
    const { chatbotId } = useParams();
    const [sessionId, setSessionId] = useState<string | undefined>(session);
    const { defaultQuestions } = chatbotCustomization || {};
    const { brandColor } = customThemes;
    const formMethods = useForm<{ message: string }>({
        resolver: zodResolver(
            z.object({ message: NoneEmptyStringSchema("message") })
        ),
    });

    const submit = useSubmitData();
    const onSubmit = async (formValues: { message: string }) => {
        let currentSessionId = sessionId;

        if (!currentSessionId) {
            currentSessionId = await generateSessionId();
            setSessionId(currentSessionId);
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
            action: `/dashboard/ai-chatbot/${chatbotId}/preview?sessionId=${currentSessionId}`,
            method: "POST",
        });
    };

    useEffect(() => {
        if (actionData) {
            setSession(actionData.session_id);
        }
    }, [actionData]);

    return (
        <div className={"flex h-full flex-col overflow-hidden"}>
            <FormProvider {...formMethods}>
                <form
                    onSubmit={formMethods.handleSubmit(onSubmit)}
                    className={
                        "relative z-10 flex h-full flex-col items-center justify-end overflow-hidden rounded-2xl bg-white px-2 pb-4"
                    }
                >
                    <MessagesSection session={session} />

                    <div
                        className={
                            "no-scrollbar flex w-full items-end gap-2 overflow-x-scroll pt-4 pb-2"
                        }
                    >
                        {defaultQuestions?.map((message, index) => (
                            <button
                                type={"button"}
                                onClick={() => {
                                    formMethods.setValue("message", message);
                                    void onSubmit({ message });
                                }}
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
                            </button>
                        ))}
                    </div>
                    <ChatbotInput onSubmit={onSubmit} />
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
                </form>
            </FormProvider>
        </div>
    );
};

export default PreviewChatbotMessagesSection;
