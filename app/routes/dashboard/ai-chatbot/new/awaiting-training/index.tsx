import { PaintBoardIcon, RobotIcon } from "~/components/icons";
import { CHATBOT_STATUS } from "~/constants";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Hide from "~/components/hide";
import LinkButton from "~/components/buttons/link-button";
import { serializeQueryParams } from "r3-utils/utils";
import { trainingMessages } from "~/routes/dashboard/ai-chatbot/new/awaiting-training/training-messages";
import { useEffect } from "react";
import { useSearchParamsState } from "r3-utils/hooks";
import { useTrainingProgressStatusContext } from "~/providers/progress-modal-provider";

const AwaitingTraining = () => {
    const [searchParams] = useSearchParamsState<{
        chatbotId: string;
        knowledgeId: string;
    }>();

    const { currentMessageIndex, showSuccess, trainingStatus, setKnowledgeId } =
        useTrainingProgressStatusContext();

    useEffect(() => {
        if (searchParams.knowledgeId) setKnowledgeId(searchParams.knowledgeId);
    }, [searchParams]);

    const isFailed = trainingStatus === CHATBOT_STATUS.FAILED;
    const isTraining = !showSuccess && !isFailed;

    const params = serializeQueryParams({ ...searchParams });

    return (
        <div className="flex justify-center">
            <div className="flex h-[80vh] w-full max-w-lg flex-col items-center justify-center space-y-8">
                <img src="/images/chatbot-bg.png" alt="chatbot" />
                <Hide condition={!isTraining}>
                    <div className="text-center">
                        <h1 className="text-xl font-semibold">
                            Training Your Assistant
                        </h1>
                        <p className="text-sm font-light text-gray-500">
                            Hang tight, we&apos;re making your assistant
                            smarter...
                        </p>
                        <p className="text-sm font-light text-gray-500">
                            You can continue customizing your chatbot while
                            it&apos;s training.
                        </p>
                    </div>
                </Hide>

                <div className="w-full space-y-4 text-center">
                    <Hide condition={!isTraining}>
                        <p className="text-secondary-500 text-sm">
                            {trainingMessages[currentMessageIndex]}
                        </p>
                    </Hide>
                    <Hide condition={!showSuccess}>
                        <div className="flex flex-col items-center space-y-4">
                            <h1 className="text-xl font-semibold">
                                Your chatbot is ready!
                            </h1>
                            <p className="text-sm font-light">
                                Your assistant has been successfully trained and
                                is now ready to start handling conversations.
                            </p>
                        </div>
                    </Hide>
                    <Hide condition={!isFailed}>
                        <div className="flex flex-col items-center space-y-4">
                            <h1 className="text-xl font-medium text-red-600">
                                Training Failed!
                            </h1>
                            <p className="text-sm text-gray-500">
                                Your assistant failed to train. Please try
                                again!
                            </p>
                        </div>
                    </Hide>
                </div>

                <div className="flex items-center gap-2">
                    <LinkButton
                        href={`/dashboard/ai-chatbot/new/customize-chatbot?${params}`}
                        leftIcon={<PaintBoardIcon className="size-4" />}
                        intent="secondary"
                        className="bg-secondary-500 flex w-fit items-center border-none font-semibold text-black"
                    >
                        Customize your Chatbot
                    </LinkButton>
                    <Hide condition={!showSuccess}>
                        <LinkButton
                            href={`/dashboard/ai-chatbot/${searchParams.chatbotId}`}
                            leftIcon={<RobotIcon className="size-4.5" />}
                            intent="secondary"
                            className="bg-secondary-500 flex w-fit items-center border-none font-semibold"
                        >
                            View Chatbot
                        </LinkButton>
                    </Hide>
                    <Hide condition={!isFailed}>
                        <LinkButton
                            href={`/dashboard/ai-chatbot/new/customize-chatbot?${params}`}
                            leftIcon={
                                <ExclamationCircleIcon className="size-4" />
                            }
                            intent="secondary"
                            className="flex w-fit items-center border-none bg-red-500 font-semibold text-white"
                        >
                            Try Training Again
                        </LinkButton>
                    </Hide>
                </div>
            </div>
        </div>
    );
};

export default AwaitingTraining;
export const ErrorBoundary = () => <GeneralErrorBoundary />;
