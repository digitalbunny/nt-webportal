import { Dialog, Transition } from "@headlessui/react";
import React, { Fragment, useEffect, useState } from "react";
import { RobotIcon, ShareIcon2 } from "~/components/icons";
import { createPortal } from "react-dom";
import IconButton from "~/components/buttons/icon-button";
import LinkButton from "~/components/buttons/link-button";
import ProgressBar from "~/components/progress-bar";
import { useProgressModal } from "~/providers/progress-modal-provider";
import { XMarkIcon } from "@heroicons/react/24/outline";

export default function ProgressModal() {
    const { isModalOpen, closeModal, trainingProgress } = useProgressModal();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    const modalContent = (
        <Transition appear show={isModalOpen} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={closeModal}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div
                        className="fixed inset-0 bg-transparent"
                        aria-hidden="true"
                    />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-start justify-end p-4">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                            enterTo="opacity-100 translate-y-0 sm:scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                            leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                        >
                            <Dialog.Panel className="w-full max-w-sm transform overflow-hidden rounded-lg border border-gray-200 bg-white p-2 text-left align-middle shadow-xl transition-all">
                                <div className="flex w-full items-start gap-2">
                                    {/* Chatbot Image */}
                                    <div>
                                        <img
                                            src={"/images/chatbot.png"}
                                            alt={"chatbot"}
                                            loading={"eager"}
                                            width={60}
                                        />
                                    </div>

                                    {trainingProgress.status ===
                                        "in-progress" && (
                                        <div className={"flex-1 space-y-1"}>
                                            <h1
                                                className={
                                                    "text-sm font-semibold"
                                                }
                                            >
                                                Your chatbot is training
                                            </h1>
                                            <ProgressBar
                                                progress={100}
                                                duration={2000}
                                            />
                                            <div
                                                className={
                                                    "text-secondary-500 flex gap-2"
                                                }
                                            >
                                                <span className="text-xs">
                                                    {
                                                        trainingProgress.percentage
                                                    }
                                                    %
                                                </span>
                                                <span className="text-xs">
                                                    {trainingProgress.message}
                                                </span>
                                            </div>
                                        </div>
                                    )}

                                    {trainingProgress.status === "complete" && (
                                        <div className={"flex-1 space-y-1"}>
                                            <h1
                                                className={
                                                    "text-sm font-semibold"
                                                }
                                            >
                                                Your chatbot is ready!
                                            </h1>
                                            <p className={"text-xs font-light"}>
                                                Your assistant has been
                                                successfully trained and is now
                                                ready to start handling
                                                conversations.
                                            </p>
                                            <div className={"mt-2 flex gap-2"}>
                                                <LinkButton
                                                    leftIcon={
                                                        <ShareIcon2
                                                            className={
                                                                "text-secondary-500"
                                                            }
                                                        />
                                                    }
                                                    intent={"secondary"}
                                                    className={
                                                        "bg-secondary-100 text-secondary-500"
                                                    }
                                                >
                                                    Share
                                                </LinkButton>
                                                <LinkButton
                                                    leftIcon={<RobotIcon />}
                                                    intent={"secondary"}
                                                >
                                                    Launch Chatbot
                                                </LinkButton>
                                            </div>
                                        </div>
                                    )}

                                    {trainingProgress.status === "failed" && (
                                        <div className={"flex-1 space-y-1"}>
                                            <h1
                                                className={
                                                    "text-sm font-medium text-red-600"
                                                }
                                            >
                                                Training Failed!
                                            </h1>
                                            <p className="text-xs text-gray-500">
                                                Please try again or check logs.
                                            </p>
                                        </div>
                                    )}

                                    <div>
                                        <IconButton
                                            className={"border-none p-0"}
                                            icon={
                                                <XMarkIcon
                                                    className={"size-4"}
                                                />
                                            }
                                            onClick={closeModal}
                                        />
                                    </div>
                                </div>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );

    return createPortal(
        modalContent,
        document.getElementById("progress-modal-portal")!
    );
}
