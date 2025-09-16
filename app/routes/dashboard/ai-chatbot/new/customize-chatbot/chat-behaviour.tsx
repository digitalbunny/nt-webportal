import { Controller, useFormContext } from "react-hook-form";
import React, { type FC, Fragment, useState } from "react";
import renderFormField, { type FormField } from "~/utils/render-form-field";
import { Accordion } from "~/components/accordion";
import type { ChatbotStyleType } from "~/routes/dashboard/ai-chatbot/$chatbotId/styling/resources";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { cn } from "~/utils";
import type { CustomizeChatbotFormType } from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/manage-customize-chatbot-form";
import CustomPromptExamples from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/custom-prompt-examples";
import { GaugeSelect } from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/gauge-input";

export interface ChatBehaviourFieldsProps {
    fields: FormField<CustomizeChatbotFormType>[];
    chatbotStyle: ChatbotStyleType | undefined;
}

const ChatBehaviour: FC<ChatBehaviourFieldsProps> = ({
    fields,
    chatbotStyle,
}) => {
    const { control } = useFormContext<CustomizeChatbotFormType>();
    const [openExamples, setOpenExamples] = useState(false);

    return (
        <Accordion.Item
            value="chatbot-behaviour"
            className="bg-primary-50 border-primary-100 data-[state=open]:border-secondary-400 rounded-2xl border data-[state=open]:border data-[state=open]:bg-transparent"
        >
            <Accordion.Trigger
                className={cn(
                    "flex w-full items-center justify-between p-4",
                    "text-black"
                )}
            >
                <p className="text-base leading-6 font-semibold tracking-[0.15px]">
                    Chatbot Behaviour
                </p>
                <ChevronDownIcon className="size-5 transition-transform duration-200 data-[state=open]:rotate-180" />
            </Accordion.Trigger>

            <Accordion.Content
                className={cn(
                    "overflow-hidden",
                    "px-0 py-0 data-[state=open]:px-4 data-[state=open]:pb-4",
                    "data-[state=closed]:animate-accordion-up",
                    "data-[state=open]:animate-accordion-down"
                )}
            >
                <div className={"space-y-4"}>
                    <div className="space-y-4">
                        {fields.slice(2, 3).map((field, i) => (
                            <Fragment key={i}>
                                {renderFormField(field)}
                            </Fragment>
                        ))}
                    </div>
                    <div>
                        <Controller
                            name="temperature"
                            control={control}
                            defaultValue={
                                chatbotStyle?.chatbotSetup?.creativity
                            }
                            render={({ field }) => (
                                <GaugeSelect
                                    onChange={field.onChange}
                                    value={field.value}
                                />
                            )}
                        />
                    </div>
                    <div className="space-y-4">
                        {fields.slice(3, 4).map((field, i) => (
                            <Fragment key={i}>
                                {renderFormField(field)}
                            </Fragment>
                        ))}
                    </div>
                    <div className="relative space-y-4">
                        <button
                            type={"button"}
                            onClick={() => setOpenExamples(!openExamples)}
                            className="hover:text-secondary-400 text-secondary-600 absolute top-0 right-0 cursor-pointer text-xs"
                        >
                            Examples
                        </button>
                        {fields.slice(4, 5).map((field, i) => (
                            <Fragment key={i}>
                                {renderFormField(field)}
                            </Fragment>
                        ))}
                    </div>
                    <CustomPromptExamples
                        onClose={() => setOpenExamples(false)}
                        open={openExamples}
                    />
                </div>
            </Accordion.Content>
        </Accordion.Item>
    );
};

export default ChatBehaviour;
