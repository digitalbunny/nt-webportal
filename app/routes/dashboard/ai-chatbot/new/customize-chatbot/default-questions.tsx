import { Controller, useFormContext } from "react-hook-form";
import { Accordion } from "~/components/accordion";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import ChipInput from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/chip-input";
import { cn } from "~/utils";
import type { CustomizeChatbotFormType } from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/manage-customize-chatbot-form";
import React from "react";

const DefaultQuestions = () => {
    const { control } = useFormContext<CustomizeChatbotFormType>();
    return (
        <Accordion.Item
            value="default-questions"
            className="bg-primary-50 border-primary-100 data-[state=open]:border-secondary-400 rounded-2xl border data-[state=open]:border data-[state=open]:bg-transparent"
        >
            <Accordion.Trigger
                className={cn(
                    "flex w-full items-center justify-between p-4",
                    "text-black"
                )}
            >
                <p className="text-base leading-6 font-semibold tracking-[0.15px]">
                    Default Questions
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
                <Controller
                    name="defaultQuestions"
                    control={control}
                    defaultValue={[]} // Make sure this is an empty array of strings
                    render={({
                        field: { onChange, value },
                        fieldState: { error },
                    }) => (
                        <div>
                            <ChipInput
                                value={value || []} // Ensure value is always an array, even if undefined initially
                                onChange={onChange}
                                placeholder="Add a question text..."
                                className="w-full max-w-full"
                            />
                            {error && (
                                <p className="mt-1 text-sm text-red-600">
                                    {error.message}
                                </p>
                            )}
                        </div>
                    )}
                />
            </Accordion.Content>
        </Accordion.Item>
    );
};

export default DefaultQuestions;
