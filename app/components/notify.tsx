import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid";
import { toast as notify, Toaster } from "sonner";
import React, { type FC, useEffect } from "react";
import { CHATBOT_STATUS } from "~/constants";
import { ProgressToast } from "~/components/progress-toast";
import type { ToastMessage } from "remix-toast";
import { useLocation } from "react-router";
import { useTrainingProgressStatusContext } from "~/providers/progress-modal-provider";

const Notify: FC<{ toast?: ToastMessage }> = ({ toast }) => {
    const { trainingProgress, setTrainingProgress } =
        useTrainingProgressStatusContext();
    const { pathname } = useLocation();
    const EXCLUDED_PATH = "/dashboard/ai-chatbot/new/awaiting-training";
    const shouldRenderProgressModal = pathname !== EXCLUDED_PATH;

    useEffect(() => {
        if (toast?.type === "error") {
            notify.error(toast.message);
        }
        if (toast?.type === "success") {
            notify.success(toast.message);
        }
        if (trainingProgress && shouldRenderProgressModal)
            notify.custom(() => <ProgressToast />, {
                duration:
                    trainingProgress?.value == CHATBOT_STATUS.STARTED
                        ? Infinity
                        : 3000,
                onAutoClose: () => setTrainingProgress(undefined),
                onDismiss: () => setTrainingProgress(undefined),
                position: "top-right",
            });
    }, [toast, trainingProgress, pathname]);

    return (
        <Toaster
            position={"top-center"}
            icons={{
                error: <XCircleIcon className={"text-red-500"} />,
                success: <CheckCircleIcon className={"text-green-500"} />,
            }}
        />
    );
};
export default Notify;
