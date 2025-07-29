import {
    CheckCircleIcon,
    ClockIcon,
    ExclamationCircleIcon,
} from "@heroicons/react/24/outline";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { RobotIcon } from "~/components/icons";

interface TrainingProgress {
    status: "INPROGRESS" | "SUCCESS" | "FAILED";
    message: string;
}

interface TrainingToastNotificationProps {
    isOpen: boolean;
    trainingProgress: TrainingProgress;
    knowledgeId: string | null;
    chatbotId?: string | null;
    onClose: () => void;
}

export const TrainingToastNotification: React.FC<
    TrainingToastNotificationProps
> = ({ isOpen, trainingProgress, knowledgeId, chatbotId, onClose }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isVisible, setIsVisible] = useState(false);
    const [shouldRender, setShouldRender] = useState(false);

    const isOnAwaitingPage =
        location.pathname === "/dashboard/ai-chatbot/new/awaiting-training";

    const goToAwaitingPage = () => {
        const searchParams = new URLSearchParams();
        if (knowledgeId) searchParams.set("knowledge_id", knowledgeId);
        if (chatbotId) searchParams.set("chatbot_id", chatbotId);

        navigate(
            `/dashboard/ai-chatbot/new/awaiting-training?${searchParams.toString()}`
        );
        onClose();
    };

    const goToChatbot = () => {
        if (chatbotId) {
            navigate(`/dashboard/ai-chatbot/${chatbotId}`);
            onClose();
        }
    };

    const handleClose = () => {
        setIsVisible(false);
        setTimeout(() => {
            setShouldRender(false);
            onClose();
        }, 300); // Wait for exit animation
    };

    // Handle visibility changes
    useEffect(() => {
        if (isOpen) {
            setShouldRender(true);
            // Small delay to trigger enter animation
            setTimeout(() => setIsVisible(true), 10);
        } else {
            setIsVisible(false);
            setTimeout(() => setShouldRender(false), 300);
        }
    }, [isOpen]);

    // Auto dismiss for completed states
    useEffect(() => {
        if (
            isVisible &&
            (trainingProgress.status === "SUCCESS" ||
                trainingProgress.status === "FAILED")
        ) {
            const timer = setTimeout(() => {
                handleClose();
            }, 10000); // 10 seconds

            return () => clearTimeout(timer);
        }
    }, [isVisible, trainingProgress.status]);

    if (!shouldRender) return null;

    const getStatusConfig = () => {
        switch (trainingProgress.status) {
            case "INPROGRESS":
                return {
                    className: "border-blue-200 bg-blue-50",
                    icon: <ClockIcon className="h-5 w-5 text-blue-500" />,
                };
            case "SUCCESS":
                return {
                    className: "border-green-200 bg-green-50",
                    icon: (
                        <CheckCircleIcon className="h-5 w-5 text-green-500" />
                    ),
                };
            case "FAILED":
                return {
                    className: "border-red-200 bg-red-50",
                    icon: (
                        <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
                    ),
                };
            default:
                return {
                    className: "border-gray-200 bg-gray-50",
                    icon: <RobotIcon className="h-5 w-5 text-gray-500" />,
                };
        }
    };

    const statusConfig = getStatusConfig();

    return (
        <div
            className={`fixed top-4 right-4 z-50 transition-all duration-300 ease-in-out ${
                isVisible
                    ? "translate-y-0 transform opacity-100"
                    : "-translate-y-2 transform opacity-0"
            }`}
            style={{ zIndex: 9999 }}
        >
            <div
                className={`flex max-w-sm min-w-80 items-start rounded-lg border p-4 shadow-lg ${statusConfig.className}`}
            >
                <div className="mt-0.5 mr-3 flex-shrink-0">
                    {statusConfig.icon}
                </div>
                <div className="min-w-0 flex-1">
                    <div className="flex flex-col space-y-2">
                        <div className="flex items-center space-x-2">
                            <RobotIcon className="h-4 w-4" />
                            <span className="text-sm font-medium">
                                AI Chatbot Training
                            </span>
                        </div>
                        <p className="text-sm text-gray-600">
                            {trainingProgress.message}
                        </p>

                        {/* Action buttons */}
                        <div className="mt-2 flex space-x-2">
                            {!isOnAwaitingPage &&
                                trainingProgress.status === "INPROGRESS" && (
                                    <button
                                        onClick={goToAwaitingPage}
                                        className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700 transition-colors hover:bg-blue-200"
                                    >
                                        View Progress
                                    </button>
                                )}

                            {trainingProgress.status === "SUCCESS" &&
                                chatbotId && (
                                    <>
                                        <button
                                            onClick={goToChatbot}
                                            className="rounded bg-green-100 px-2 py-1 text-xs text-green-700 transition-colors hover:bg-green-200"
                                        >
                                            View Chatbot
                                        </button>
                                        {!isOnAwaitingPage && (
                                            <button
                                                onClick={goToAwaitingPage}
                                                className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-700 transition-colors hover:bg-gray-200"
                                            >
                                                View Details
                                            </button>
                                        )}
                                    </>
                                )}

                            {trainingProgress.status === "FAILED" && (
                                <button
                                    onClick={goToAwaitingPage}
                                    className="rounded bg-red-100 px-2 py-1 text-xs text-red-700 transition-colors hover:bg-red-200"
                                >
                                    Try Again
                                </button>
                            )}
                        </div>
                    </div>
                </div>
                <button
                    onClick={handleClose}
                    className="ml-2 flex-shrink-0 text-gray-400 transition-colors hover:text-gray-600"
                >
                    <svg
                        className="h-4 w-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                    >
                        <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        />
                    </svg>
                </button>
            </div>
        </div>
    );
};
