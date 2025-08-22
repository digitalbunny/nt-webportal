import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid";
import { type FC, useEffect, useRef } from "react";
import { toast as notify, Toaster } from "sonner";
import { CHATBOT_STATUS } from "~/constants";
import { ProgressToast } from "~/components/progress-toast";
import type { ToastMessage } from "remix-toast";
import { useLocation } from "react-router";
import { useTrainingProgressStatusContext } from "~/providers/progress-modal-provider";

interface NotifyProps {
    toast?: ToastMessage;
}

const EXCLUDED_PATH = "/dashboard/ai-chatbot/new/awaiting-training";

const Notify: FC<NotifyProps> = ({ toast }) => {
    const { playSound, trainingProgress, setTrainingProgress } =
        useTrainingProgressStatusContext();
    const { pathname } = useLocation();
    const shouldRenderProgressModal = pathname !== EXCLUDED_PATH;

    // Keep track of the last shown progress state so we don't show the same toast repeatedly
    const lastProgressRef = useRef<typeof trainingProgress>(undefined);

    useEffect(() => {
        // Handle success/error toast
        if (toast?.type === "error") {
            notify.error(toast.message);
        } else if (toast?.type === "success") {
            notify.success(toast.message);
        }
    }, [toast?.type, toast?.message]);

    useEffect(() => {
        if (
            shouldRenderProgressModal &&
            trainingProgress !== undefined &&
            trainingProgress !== null &&
            trainingProgress !== lastProgressRef.current // Only trigger when it changes
        ) {
            lastProgressRef.current = trainingProgress;

            notify.custom(
                () => <ProgressToast trainingProgress={trainingProgress} />,
                {
                    duration:
                        trainingProgress === CHATBOT_STATUS.STARTED
                            ? Infinity
                            : 3000,
                    onAutoClose: () => setTrainingProgress(undefined),
                    onDismiss: () => {
                        if (
                            trainingProgress === CHATBOT_STATUS.SUCCESS ||
                            trainingProgress === CHATBOT_STATUS.FAILED
                        ) {
                            setTrainingProgress(undefined);
                        }
                    },
                    position: "top-right",
                }
            );
        }
        if (trainingProgress === CHATBOT_STATUS.SUCCESS) {
            playSound("/audio.mp3");
        }
    }, [trainingProgress]);

    return (
        <Toaster
            position="top-center"
            icons={{
                error: <XCircleIcon className="text-red-500" />,
                success: <CheckCircleIcon className="text-green-500" />,
            }}
        />
    );
};

export default Notify;
