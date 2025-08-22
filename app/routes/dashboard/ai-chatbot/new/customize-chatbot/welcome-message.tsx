import React, { type FC, Fragment } from "react";
import renderFormField, { type FormField } from "~/utils/render-form-field";
import { Accordion } from "~/components/accordion";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { cn } from "~/utils";
import type { CustomizeChatbotFormType } from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/manage-customize-chatbot-form";

export interface WelcomeMessageFieldsProps {
    fields: FormField<CustomizeChatbotFormType>[];
}

const WelcomeMessage: FC<WelcomeMessageFieldsProps> = ({ fields }) => {
    return (
        <Accordion.Item
            value="welcome-message"
            className="bg-primary-50 border-primary-100 data-[state=open]:border-secondary-400 rounded-2xl border data-[state=open]:border data-[state=open]:bg-transparent"
        >
            <Accordion.Trigger
                className={cn(
                    "flex w-full items-center justify-between p-4",
                    "text-black"
                )}
            >
                <p className="text-base leading-6 font-semibold tracking-[0.15px]">
                    Welcome Message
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
                <div className="space-y-4">
                    {fields.slice(5, 6).map((field, i) => (
                        <Fragment key={i}>{renderFormField(field)}</Fragment>
                    ))}
                </div>
            </Accordion.Content>
        </Accordion.Item>
    );
};

export default WelcomeMessage;
