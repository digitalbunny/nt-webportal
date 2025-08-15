import { PaintBoardIcon, RobotIcon } from "~/components/icons";
import { CHATBOT_STATUS } from "~/constants";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";
import LinkButton from "~/components/buttons/link-button";
import { trainingMessages } from "~/routes/dashboard/ai-chatbot/new/awaiting-training/training-messages";
import { useEffect } from "react";
import { useSearchParams } from "react-router";
import { useTrainingProgressStatusContext } from "~/providers/progress-modal-provider";

const AwaitingTraining = () => {
    const [searchParams] = useSearchParams();

    const knowledgeId = searchParams.get("knowledge_id");
    const chatbotId = searchParams.get("chatbot_id");

    const { currentMessageIndex, showSuccess, trainingStatus, setKnowledgeId } =
        useTrainingProgressStatusContext();

    const currentTrainingStatus = trainingStatus;

    console.log("currentTrainingStatus", currentTrainingStatus);

    useEffect(() => {
        setKnowledgeId(knowledgeId);
    }, [knowledgeId]);

    return (
        <div className={"flex justify-center"}>
            <div
                className={
                    "flex h-[80vh] w-full max-w-lg flex-col items-center justify-center space-y-8"
                }
            >
                <img src={"/images/chatbot-bg.png"} alt={"chatbot"} />

                {!showSuccess &&
                    currentTrainingStatus !== CHATBOT_STATUS.FAILED && (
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
                        currentTrainingStatus !== CHATBOT_STATUS.FAILED && (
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

                    {currentTrainingStatus === CHATBOT_STATUS.FAILED && (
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
                    {currentTrainingStatus === CHATBOT_STATUS.FAILED && (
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
