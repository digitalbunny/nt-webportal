import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import LinkButton from "~/components/buttons/link-button";
import { Outlet } from "react-router";
import React from "react";

const NewChatbotLayout = () => {
    return (
        <section className={"flex h-full flex-col"}>
            <div className="shrink-0 px-8 py-4">
                <LinkButton
                    href="/dashboard/ai-chatbot"
                    leftIcon={<ChevronLeftIcon className="size-3" />}
                    intent="ghost"
                    className="border-none p-0"
                >
                    Back to AI Chatbots
                </LinkButton>
            </div>
            <div className="mx-auto h-full max-w-4xl flex-1 overflow-y-auto pb-12">
                <Outlet />
            </div>
        </section>
    );
};

export default NewChatbotLayout;
