import { data, useLoaderData, useSearchParams } from "react-router";
import { PaintBoardIcon, RobotIcon } from "~/components/icons";
import React, { useEffect, useRef, useState } from "react";
import { CHATBOT_STATUS } from "~/constants";
import { env } from "~/utils/env.server";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";
import LinkButton from "~/components/buttons/link-button";
import { trainingMessages } from "~/routes/dashboard/ai-chatbot/new/awaiting-training/training-messages";
import { useTrainingProgressStatusContext } from "~/providers/progress-modal-provider";
import { useTrainingStatusSSE } from "~/routes/dashboard/ai-chatbot/new/awaiting-training/resources";

const SUCCESS_SOUND = "/audio.mp3";

export const loader = () => {
    return data({ apiBaseUrl: env.API_BASE_URL });
};

const AwaitingTraining = () => {
    const { apiBaseUrl } = useLoaderData<typeof loader>();

    const [searchParams] = useSearchParams();
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const knowledgeId = searchParams.get("knowledge_id");
    const chatbotId = searchParams.get("chatbot_id");

    const { trainingStatus } = useTrainingStatusSSE(knowledgeId, apiBaseUrl);

    const { setTrainingProgress } = useTrainingProgressStatusContext();

    const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
    const [showSuccess, setShowSuccess] = useState(false);

    const currentTrainingStatus = trainingStatus;

    console.log("currentTrainingStatus", currentTrainingStatus);

    useEffect(() => {
        setTrainingProgress(currentTrainingStatus);

        if (currentTrainingStatus?.value === CHATBOT_STATUS.SUCCESS) {
            setShowSuccess(true);
            audioRef.current = new Audio(SUCCESS_SOUND);
            audioRef.current.volume = 0.5;

            if (audioRef.current) {
                audioRef.current.currentTime = 0;
                audioRef.current.play().catch((error) => {
                    console.error("Audio playback failed:", error);
                });
            }
        } else if (currentTrainingStatus?.value === CHATBOT_STATUS.FAILED) {
            setShowSuccess(false);
        }

        console.log(["Current training status --->", currentTrainingStatus]);
        let messageInterval: NodeJS.Timeout | undefined = undefined;
        if (
            currentTrainingStatus?.value !== CHATBOT_STATUS.SUCCESS &&
            currentTrainingStatus?.value !== CHATBOT_STATUS.FAILED
        ) {
            messageInterval = setInterval(() => {
                setCurrentMessageIndex(
                    (prevIndex) => (prevIndex + 1) % trainingMessages.length
                );
            }, 3000);
        }
        return () => {
            if (messageInterval !== undefined) {
                clearInterval(messageInterval);
            }
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, [currentTrainingStatus]);

    return (
        <div className={"flex justify-center"}>
            <div
                className={
                    "flex h-[80vh] w-full max-w-lg flex-col items-center justify-center space-y-8"
                }
            >
                <img src={"/images/chatbot-bg.png"} alt={"chatbot"} />

                {!showSuccess &&
                    currentTrainingStatus?.value !== CHATBOT_STATUS.FAILED && (
                        <div className={"text-center"}>
                            <h1 className={"text-xl font-semibold"}>
                                Training Your Assistant
                            </h1>
                            <p className={"text-sm font-light text-gray-500"}>
                                Hang tight, we&apos;re making your assistant
                                smarter...
                            </p>
                        </div>
                    )}

                <div className={"w-full space-y-4 text-center"}>
                    {!showSuccess &&
                        currentTrainingStatus?.value !==
                            CHATBOT_STATUS.FAILED && (
                            <p className={"text-secondary-500 text-sm"}>
                                {trainingMessages[currentMessageIndex]}
                            </p>
                        )}

                    {showSuccess && (
                        <div className={"flex flex-col items-center space-y-4"}>
                            <h1 className={"text-xl font-semibold"}>
                                Your chatbot is ready!
                            </h1>
                            <p className={"text-sm font-light"}>
                                Your assistant has been successfully trained and
                                is now ready to start handling conversations.
                            </p>
                        </div>
                    )}

                    {currentTrainingStatus?.value === CHATBOT_STATUS.FAILED && (
                        <div className={"flex flex-col items-center space-y-4"}>
                            <h1 className={"text-xl font-medium text-red-600"}>
                                Training Failed!
                            </h1>
                            <p className="text-sm text-gray-500">
                                Your assistant failed to train. Please try
                                again!
                            </p>
                        </div>
                    )}
                </div>
                <div className={"flex items-center gap-2"}>
                    <LinkButton
                        href={`/dashboard/ai-chatbot/new/customize-chatbot${chatbotId ? `?chatbot_id=${chatbotId}` : ""}`}
                        leftIcon={<PaintBoardIcon className={"size-4"} />}
                        intent={"secondary"}
                        className={
                            "bg-secondary-500 flex w-fit items-center border-none font-semibold text-black"
                        }
                    >
                        Customize your Chatbot
                    </LinkButton>
                    {showSuccess && (
                        <LinkButton
                            href={`/dashboard/ai-chatbot/${chatbotId}`}
                            leftIcon={<RobotIcon className={"size-4.5"} />}
                            intent={"secondary"}
                            className={
                                "bg-secondary-500 flex w-fit items-center border-none font-semibold"
                            }
                        >
                            View Chatbot
                        </LinkButton>
                    )}
                    {currentTrainingStatus?.value === CHATBOT_STATUS.FAILED && (
                        <LinkButton
                            href={`/dashboard/ai-chatbot/new/customize-chatbot${chatbotId ? `?chatbot_id=${chatbotId}` : ""}`}
                            leftIcon={
                                <ExclamationCircleIcon className={"size-4"} />
                            }
                            intent={"secondary"}
                            className={
                                "flex w-fit items-center border-none bg-red-500 font-semibold text-white"
                            }
                        >
                            Try Training Again
                        </LinkButton>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AwaitingTraining;
