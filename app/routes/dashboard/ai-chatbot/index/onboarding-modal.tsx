import { ArrowRightIcon } from "@heroicons/react/24/outline";
import LinkButton from "~/components/buttons/link-button";
import Modal from "~/components/modal";
import React from "react";

type OnboardingModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

const OnboardingModal = ({ isOpen, onClose }: OnboardingModalProps) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <Modal.Panel className="w-full p-0 md:w-[50rem]">
                <Modal.Head onClose={onClose} />
                <Modal.Content className="p-0">
                    <div
                        className={
                            "relative flex items-center justify-between overflow-clip pb-8"
                        }
                    >
                        <div className={"w-1/2 space-y-4 pl-10"}>
                            <h1 className={"text-secondary-500 text-sm"}>
                                Welcome to Notify Africa
                            </h1>
                            <p className={"text-lg font-semibold"}>
                                Build, Automate & Scale Your Business with AI
                            </p>
                            <div className={"space-y-4"}>
                                <p className={"text-sm font-light"}>
                                    Notify Africa offers 24/7 intelligent
                                    support tailored to the needs of African
                                    businesses, ensuring your customers always
                                    get timely help.
                                </p>
                                <div className={"flex flex-col gap-2"}>
                                    <div
                                        className={
                                            "flex items-center gap-2 text-sm font-light"
                                        }
                                    >
                                        <ArrowRightIcon className={"size-4"} />
                                        <div>24/7 Customer Support</div>
                                    </div>
                                    <div
                                        className={
                                            "flex items-center gap-2 text-sm font-light"
                                        }
                                    >
                                        <ArrowRightIcon className={"size-4"} />
                                        <div>Faster Response Times</div>
                                    </div>
                                    <div
                                        className={
                                            "flex items-center gap-2 text-sm font-light"
                                        }
                                    >
                                        <ArrowRightIcon className={"size-4"} />
                                        <div>Human-Like Interactions</div>
                                    </div>
                                    <div
                                        className={
                                            "flex items-center gap-2 text-sm font-light"
                                        }
                                    >
                                        <ArrowRightIcon className={"size-4"} />
                                        <div>Seamless Human Handoff</div>
                                    </div>
                                </div>
                            </div>
                            <LinkButton
                                href={"new"}
                                rightIcon={
                                    <ArrowRightIcon className={"size-4"} />
                                }
                                intent={"secondary"}
                                className={
                                    "bg-secondary-500 flex w-fit items-center gap-2 border-none py-3 font-semibold text-black"
                                }
                            >
                                <span>Setup your first chatbot</span>{" "}
                            </LinkButton>
                        </div>
                        <div className="absolute -right-4 w-1/2">
                            <div className="relative h-[336px] overflow-hidden rounded-2xl">
                                <img
                                    src="/images/ai-image-1.png"
                                    className="h-full w-full object-cover"
                                    alt="AI assistant providing helpful information"
                                    loading="lazy"
                                />

                                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />

                                <div className="absolute top-4 left-4">
                                    <img
                                        src="/images/notify-logo-2.svg"
                                        alt="Notify Logo"
                                        width={100}
                                        height={40}
                                        className="h-auto"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </Modal.Content>
            </Modal.Panel>
        </Modal>
    );
};

export default OnboardingModal;
