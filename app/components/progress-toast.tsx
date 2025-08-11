import React, { type FC, useEffect, useRef, useState } from "react";
import { RobotIcon, ShareIcon2 } from "~/components/icons";
import { CHATBOT_STATUS } from "~/constants";
import IconButton from "~/components/buttons/icon-button";
import LinkButton from "~/components/buttons/link-button";
import { toast as sonnerToast } from "sonner";
import { trainingMessages } from "~/routes/dashboard/ai-chatbot/new/awaiting-training/training-messages";
import { useTrainingProgressStatusContext } from "~/providers/progress-modal-provider";
import { XMarkIcon } from "@heroicons/react/24/outline";

const SUCCESS_SOUND = "/audio.mp3";

/** A fully custom toast with status-based views and audio */
export function ProgressToast() {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const { trainingProgress } = useTrainingProgressStatusContext();
    const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

    useEffect(() => {
        let messageInterval: NodeJS.Timeout | undefined;

        if (trainingProgress?.value === CHATBOT_STATUS.STARTED) {
            messageInterval = setInterval(() => {
                setCurrentMessageIndex(
                    (prevIndex) => (prevIndex + 1) % trainingMessages.length
                );
            }, 3000);
        }

        if (trainingProgress?.value === CHATBOT_STATUS.SUCCESS) {
            audioRef.current = new Audio(SUCCESS_SOUND);
            audioRef.current.volume = 0.5;

            try {
                audioRef.current.play().catch((error) => {
                    console.error("Audio playback failed:", error);
                });
            } catch (error) {
                console.error("Audio playback error:", error);
            }
        }

        return () => {
            if (messageInterval) {
                clearInterval(messageInterval);
            }
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, [trainingProgress]);

    return (
        <div className="flex w-[380px] items-center space-x-4 rounded-lg bg-white p-4 shadow-lg ring-1 ring-black/5">
            <img
                src={"/images/chatbot.png"}
                alt={"chatbot"}
                loading={"eager"}
                width={70}
                height={70}
                className={"shrink-0"}
            />
            <div className="flex flex-1 items-center">
                <ProgressModalContent
                    trainingProgress={trainingProgress?.value}
                    currentMessageIndex={currentMessageIndex}
                />
            </div>
        </div>
    );
}

export const ProgressModalContent: FC<{
    trainingProgress?: number;
    currentMessageIndex: number;
}> = ({ trainingProgress, currentMessageIndex }) => {
    const progressModalInfo = () => {
        switch (trainingProgress) {
            case CHATBOT_STATUS.STARTED:
                return {
                    description: "",
                    status: CHATBOT_STATUS.PENDING,
                    title: "Your chatbot is training",
                };
            case CHATBOT_STATUS.SUCCESS:
                return {
                    description: `Your assistant has been
                        successfully trained and is now
                        ready to start handling
                        conversations.`,
                    status: CHATBOT_STATUS.SUCCESS,
                    title: "Your chatbot is ready!",
                };
            case CHATBOT_STATUS.FAILED:
                return {
                    description: "Please try again or check logs.",
                    status: CHATBOT_STATUS.FAILED,
                    title: "Training Failed!",
                };
            default:
                return {
                    description: "",
                    status: "PENDING",
                    title: "Your chatbot is training",
                };
        }
    };

    return (
        <div className={"flex-1 space-y-1"}>
            <div className={"flex w-full items-start justify-between"}>
                <h1 className={"text-sm font-semibold"}>
                    {progressModalInfo().title}
                </h1>

                <IconButton
                    className="border-none p-0"
                    icon={<XMarkIcon className="size-5 text-black" />}
                    onClick={() => sonnerToast.dismiss()}
                />
            </div>
            {progressModalInfo().status === CHATBOT_STATUS.STARTED ? (
                <div className={"text-secondary-500 flex max-w-[90%] gap-2"}>
                    <span className="text-xs">
                        {trainingMessages[currentMessageIndex]}
                    </span>
                </div>
            ) : (
                <p className={"max-w-[90%] text-xs font-light"}>
                    {progressModalInfo().description}
                </p>
            )}
            {trainingProgress === CHATBOT_STATUS.SUCCESS && (
                <div className={"mt-2 flex gap-2"}>
                    <LinkButton
                        leftIcon={
                            <ShareIcon2
                                className={"text-secondary-500 size-3"}
                            />
                        }
                        intent={"secondary"}
                        className={
                            "bg-secondary-100 text-secondary-500 text-xs"
                        }
                    >
                        Share
                    </LinkButton>
                    <LinkButton
                        leftIcon={<RobotIcon />}
                        intent={"secondary"}
                        className={"text-xs"}
                    >
                        Launch Chatbot
                    </LinkButton>
                </div>
            )}
        </div>
    );
};
