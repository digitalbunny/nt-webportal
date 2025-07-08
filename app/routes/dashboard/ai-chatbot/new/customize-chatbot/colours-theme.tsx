import { Controller, useFormContext } from "react-hook-form";
import { Accordion } from "~/components/accordion";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { cn } from "~/utils";
import ColorInput from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/color-picker-input";
import type { CustomizeChatbotFormType } from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/manage-customize-chatbot-form";

const ColoursTheme = () => {
    const { control } = useFormContext<CustomizeChatbotFormType>();

    return (
        <Accordion.Item
            value="colors-themes"
            className="bg-primary-50 border-primary-100 data-[state=open]:border-secondary-400 rounded-2xl border data-[state=open]:border data-[state=open]:bg-transparent"
        >
            <Accordion.Trigger
                className={cn(
                    "flex w-full items-center justify-between p-4",
                    "text-black"
                )}
            >
                <p className="text-base leading-6 font-semibold tracking-[0.15px]">
                    Colours & Themes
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
                <div className={"grid grid-cols-2 gap-4"}>
                    <div className={"col-span-2"}>
                        <label className={"text-xs"}>Brand Color</label>
                        <Controller
                            name="brandColor"
                            control={control}
                            render={({ field, fieldState: { error } }) => (
                                <ColorInput
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    name={field.name}
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>
                    <div>
                        <label className={"text-xs"}>
                            Message Bubble Recipient
                        </label>
                        <Controller
                            name="userMessageBackground"
                            control={control}
                            render={({ field, fieldState: { error } }) => (
                                <ColorInput
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    name={field.name}
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>
                    <div>
                        <label className={"text-xs"}>Message Bubble Bot</label>
                        <Controller
                            name="botMessageBackground"
                            control={control}
                            render={({ field, fieldState: { error } }) => (
                                <ColorInput
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    name={field.name}
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>
                </div>
            </Accordion.Content>
        </Accordion.Item>
    );
};

export default ColoursTheme;
