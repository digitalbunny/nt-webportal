import { RobotIcon, ShareIcon2 } from "~/components/icons";
import { CHATBOT_STATUS } from "~/constants";
import IconButton from "~/components/buttons/icon-button";
import LinkButton from "~/components/buttons/link-button";
import { memo } from "react";
import { toast as sonnerToast } from "sonner";
import { trainingMessages } from "~/routes/dashboard/ai-chatbot/new/awaiting-training/training-messages";
import { useTrainingProgressStatusContext } from "~/providers/progress-modal-provider";
import { XMarkIcon } from "@heroicons/react/24/outline";

type TrainingProgress =
    | (typeof CHATBOT_STATUS)[keyof typeof CHATBOT_STATUS]
    | undefined;

interface ProgressModalInfo {
    title: string;
    description: string;
    status:
        | CHATBOT_STATUS.PENDING
        | (typeof CHATBOT_STATUS)[keyof typeof CHATBOT_STATUS];
}

/**
 * A memoized React functional component that renders a styled toast notification
 * to display the current progress of a training process.
 *
 * @constant {React.MemoExoticComponent} ProgressToast
 * @param {Object} props - The properties passed to the component.
 * @param {TrainingProgress} props.trainingProgress - The object that represents the state
 *     of the training progress, which includes relevant progress details.
 * @returns {JSX.Element} A visually styled toast containing information about the training
 *     progress, including an image, status, and a child component handling detailed content.
 */
export const ProgressToast = memo<{ trainingProgress: TrainingProgress }>(
    // eslint-disable-next-line react/prop-types
    ({ trainingProgress }) => {
        const { currentMessageIndex } = useTrainingProgressStatusContext();

        return (
            <div
                className="flex w-[380px] items-center space-x-4 rounded-lg bg-white p-4 shadow-lg ring-1 ring-black/5"
                role="status"
                aria-live="polite"
            >
                <img
                    src="/images/chatbot.png"
                    alt="Chatbot"
                    loading="eager"
                    width={70}
                    height={70}
                    className="shrink-0"
                />
                <div className="flex flex-1 items-center">
                    <ProgressModalContent
                        trainingProgress={trainingProgress}
                        currentMessageIndex={currentMessageIndex}
                    />
                </div>
            </div>
        );
    }
);

ProgressToast.displayName = "ProgressToast";

/**
 * A memoized React component that renders the content displayed within
 * a progress modal during chatbot training based on the current training status
 * and message index.
 *
 * The component handles different states of the chatbot training process:
 * - `CHATBOT_STATUS.STARTED`: Displays an in-progress message.
 * - `CHATBOT_STATUS.SUCCESS`: Displays a success message and provides options to share or launch the chatbot.
 * - `CHATBOT_STATUS.FAILED`: Displays an error message with instructions to retry or check logs.
 * - Default state: Displays a pending message if training hasn't started.
 *
 * Props:
 * - `trainingProgress`: Represents the current status of the chatbot training process.
 * - `currentMessageIndex`: Represents the index of the current training message in the process.
 *
 * Returns:
 * - A rendered set of components reflecting the current training progress, including titles, descriptions, and interactive buttons for user actions based on the training state's outcome.
 */
export const ProgressModalContent = memo<{
    trainingProgress: TrainingProgress;
    currentMessageIndex: number;
    // eslint-disable-next-line react/prop-types
}>(({ trainingProgress, currentMessageIndex }) => {
    const progressModalInfo = (): ProgressModalInfo => {
        switch (trainingProgress) {
            case CHATBOT_STATUS.STARTED:
                return {
                    description: "",
                    status: CHATBOT_STATUS.STARTED,
                    title: "Your chatbot is training",
                };
            case CHATBOT_STATUS.SUCCESS:
                return {
                    description:
                        "Your assistant has been successfully trained and is now ready to start handling conversations.",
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
                    description: "Waiting for training to start.",
                    status: CHATBOT_STATUS.PENDING,
                    title: "Your chatbot is preparing",
                };
        }
    };

    const { title, description, status } = progressModalInfo();

    return (
        <div className="flex-1 space-y-1">
            <div className="flex w-full items-start justify-between">
                <h1 className="text-sm font-semibold">{title}</h1>
                <IconButton
                    className="border-none p-0"
                    icon={<XMarkIcon className="size-5 text-black" />}
                    onClick={() => sonnerToast.dismiss()}
                    aria-label="Dismiss toast"
                />
            </div>
            {status === CHATBOT_STATUS.STARTED ? (
                <div className="text-secondary-500 flex max-w-[90%] gap-2">
                    <span className="text-xs">
                        {trainingMessages[currentMessageIndex] ||
                            "Training in progress..."}
                    </span>
                </div>
            ) : (
                <p className="max-w-[90%] text-xs font-light">{description}</p>
            )}
            {status === CHATBOT_STATUS.SUCCESS && (
                <div className="mt-2 flex gap-2">
                    <LinkButton
                        leftIcon={
                            <ShareIcon2 className="text-secondary-500 size-3" />
                        }
                        intent="secondary"
                        className="bg-secondary-100 text-secondary-500 text-xs"
                        aria-label="Share chatbot"
                    >
                        Share
                    </LinkButton>
                    <LinkButton
                        leftIcon={<RobotIcon />}
                        intent="secondary"
                        className="text-xs"
                        aria-label="Launch chatbot"
                    >
                        Launch Chatbot
                    </LinkButton>
                </div>
            )}
        </div>
    );
});

ProgressModalContent.displayName = "ProgressModalContent";
