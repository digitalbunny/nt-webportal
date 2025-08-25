import { Accordion } from "~/components/accordion";
import Avatar from "~/components/avatar";
import AvatarCard from "~/components/cards/avatar-card";
import BasicButton from "~/components/buttons/basic-button";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { cn } from "~/utils";
import React from "react";

const ActionsSection = () => {
    return (
        <Accordion.Item
            value="action-options"
            className="border-b border-gray-200"
        >
            <Accordion.Trigger
                className={cn(
                    "flex w-full items-center justify-between px-4",
                    "text-black"
                )}
            >
                <p className="text-base leading-6 font-semibold tracking-[0.15px]">
                    Actions
                </p>
                <ChevronDownIcon className="size-5 transition-transform duration-200 data-[state=open]:rotate-180" />
            </Accordion.Trigger>

            <Accordion.Content
                className={cn(
                    "flex flex-col items-start justify-center space-y-4 overflow-hidden",
                    "p-0 data-[state=open]:px-4 data-[state=open]:py-4",
                    "data-[state=closed]:animate-accordion-up",
                    "data-[state=open]:animate-accordion-down"
                )}
            >
                <div className={"items-between w-full gap-2"}>
                    <BasicButton
                        intent={"secondary"}
                        className={"flex-1 p-2 font-light text-white"}
                    >
                        Mark Resolved
                    </BasicButton>
                    <BasicButton
                        intent={"secondary"}
                        className={
                            "flex-1 bg-blue-900 p-2 font-light text-white hover:bg-blue-800"
                        }
                    >
                        Transfer to human
                    </BasicButton>
                </div>
                <div>
                    <h3 className={"mb-2 text-xs font-medium text-gray-500"}>
                        Assign to operator
                    </h3>
                    <div className={"flex justify-between"}>
                        <AvatarCard
                            title="John Doe"
                            description=""
                            avatar={
                                <Avatar
                                    name={"John Doe"}
                                    className="rounded-full"
                                    size={24}
                                />
                            }
                        />
                    </div>
                </div>
            </Accordion.Content>
        </Accordion.Item>
    );
};

export default ActionsSection;
