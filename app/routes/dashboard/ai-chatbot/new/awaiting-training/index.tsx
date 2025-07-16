import React, { useEffect, useState } from "react";
import LinkButton from "~/components/buttons/link-button";
import { PaintBoardIcon } from "~/components/icons";
import { useSearchParams } from "react-router";
import { useTrainingStatusSSE } from "~/routes/dashboard/ai-chatbot/new/awaiting-training/resources";

const trainingMessages = [
    "Analyzing data patterns for optimal learning...",
    "Integrating advanced language models...",
    "Enhancing conversational fluency...",
    "Calibrating emotional intelligence protocols...",
    "Optimizing response time and accuracy...",
    "Building a vast knowledge base...",
    "Refining contextual understanding...",
    "Ensuring seamless user interaction...",
    "Performing final diagnostic checks...",
    "Almost there, just a few more tweaks...",
];

const AwaitingTraining = () => {
    const [searchParams] = useSearchParams();

    const knowledgeId = searchParams.get("knowledge_id");

    const { trainingStatus, sseError, isLoadingSSE } =
        useTrainingStatusSSE(knowledgeId);

    console.log(["======knowledge id"], knowledgeId);

    const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
    const currentTrainingStatus = trainingStatus;

    useEffect(() => {
        let messageInterval: NodeJS.Timeout | undefined = undefined;

        if (
            currentTrainingStatus &&
            currentTrainingStatus !== "SUCCESS" &&
            currentTrainingStatus !== "FAILED"
        ) {
            messageInterval = setInterval(() => {
                setCurrentMessageIndex(
                    (prevIndex) => (prevIndex + 1) % trainingMessages.length
                );
            }, 2000);
        } else {
            if (messageInterval !== undefined) {
                clearInterval(messageInterval);
            }
        }

        return () => {
            if (messageInterval !== undefined) {
                clearInterval(messageInterval);
            }
        };
    }, [currentTrainingStatus]);

    return (
        <div className={"flex justify-center"}>
            <div
                className={
                    "flex h-[65vh] w-full max-w-lg flex-col items-center justify-center space-y-8"
                }
            >
                <img src={"/images/chatbot-bg.png"} alt={"chatbot"} />
                {currentTrainingStatus &&
                    currentTrainingStatus !== "SUCCESS" &&
                    currentTrainingStatus !== "FAILED" && (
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
                    {/*{sseError && (*/}
                    {/*    <p style={{ color: "red" }}>Error: {sseError}</p>*/}
                    {/*)}*/}
                    {isLoadingSSE && !sseError && (
                        <p className={"text-secondary-500 text-sm"}>
                            Establishing connection for updates...
                        </p>
                    )}
                    {currentTrainingStatus &&
                    currentTrainingStatus !== "SUCCESS" &&
                    currentTrainingStatus !== "FAILED" ? (
                        <p className={"text-secondary-500 text-sm"}>
                            {trainingMessages[currentMessageIndex]}
                        </p>
                    ) : currentTrainingStatus === "SUCCESS" ? (
                        <div className={"flex flex-col items-center space-y-4"}>
                            <h1 className={"text-xl font-semibold"}>
                                Your chatbot is ready!
                            </h1>
                            <p className={"text-sm font-light"}>
                                Your assistant has been successfully trained and
                                is now ready to start handling conversations.
                            </p>
                        </div>
                    ) : currentTrainingStatus === "FAILED" ? (
                        <div className={"flex flex-col items-center space-y-4"}>
                            <h1 className={"text-xl font-medium text-red-600"}>
                                Training Failed!
                            </h1>
                            <p className="text-sm text-gray-500">
                                Please try again or check logs.
                            </p>
                        </div>
                    ) : null}
                </div>

                <LinkButton
                    href={`/dashboard/ai-chatbot/new/customize-chatbot`}
                    leftIcon={<PaintBoardIcon className={"size-4"} />}
                    intent={"secondary"}
                    className={
                        "bg-secondary-500 flex w-fit items-center border-none font-semibold text-black"
                    }
                >
                    Customize your Chatbot
                </LinkButton>

                {currentTrainingStatus === "FAILED" && (
                    <LinkButton
                        href={"/dashboard/ai-chatbot/new/customize-chatbot"}
                        leftIcon={<PaintBoardIcon className={"size-4"} />}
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
    );
};

export default AwaitingTraining;
