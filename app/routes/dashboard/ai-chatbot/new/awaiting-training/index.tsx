import LinkButton from "~/components/buttons/link-button";
import { PaintBoardIcon } from "~/components/icons";
import ProgressBar from "~/components/progress-bar";
import React from "react";

const AwaitingTraining = () => {
    return (
        <div className={"flex justify-center"}>
            <div
                className={
                    "flex h-[65vh] w-full max-w-lg flex-col items-center justify-center space-y-8"
                }
            >
                <img src={"/images/chatbot-bg.png"} alt={"chatbot"} />
                <div className={"text-center"}>
                    <h1 className={"text-xl font-semibold"}>
                        Training You Assistant
                    </h1>
                    <p className={"text-sm font-light text-gray-500"}>
                        Hang tight, we&apos;re making your assistant smarter...
                    </p>
                </div>

                <div className={"w-full space-y-4 text-center"}>
                    <ProgressBar progress={75} duration={2000} />
                    <p className={"text-secondary-500 text-sm"}>
                        75% Loading empathy protocols...
                    </p>
                </div>

                <LinkButton
                    href={"/dashboard/ai-chatbot/new/customize-chatbot"}
                    leftIcon={<PaintBoardIcon className={"size-4"} />}
                    intent={"secondary"}
                    className={
                        "bg-secondary-500 flex w-fit items-center border-none font-semibold text-black"
                    }
                >
                    Customize your Chatbot
                </LinkButton>
            </div>
        </div>
    );
};

export default AwaitingTraining;
