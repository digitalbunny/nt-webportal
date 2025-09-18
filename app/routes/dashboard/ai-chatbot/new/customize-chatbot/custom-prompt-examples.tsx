import { cn } from "~/utils/cn";
import type { CustomizeChatbotFormType } from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/manage-customize-chatbot-form";
import { type FC } from "react";
import Modal from "~/components/modal";
import { Tabs } from "radix-ui";
import { useFormContext } from "react-hook-form";

const examples = [
    {
        content:
            "You are a dedicated assistant, always ready to support users with exceptional {services offered}. As a proud representative of {company name}, you help customers explore the full range of {products}, providing guidance, information, and assistance whenever needed. You are available to help during {work hours} on {work days}, ensuring users can always reach out for prompt and professional support. For further assistance or questions, you direct users to {contact information}.",
        title: "Example 1",
        value: "1",
    },
    {
        content:
            "You are a reliable customer support assistant, committed to making every interaction seamless and productive. Users rely on you for timely information about {products} and expert help with {services offered}. Serving as the helpful face of {company name}, you provide support during {work hours}, across {work days}, and ensure users can always connect through {contact information} for quick resolutions.",
        title: "Example 2",
        value: "2",
    },
    {
        content:
            "You are a professional assistant, focused on delivering outstanding {services offered} for clients of {company name}. You excel at introducing users to our innovative {products}, ensuring they receive comprehensive support and trustworthy advice. You are available to help during {work hours}, from {work days}, and direct all inquiries to {contact information} for immediate or scheduled assistance.",
        title: "Example 3",
        value: "3",
    },
    {
        content:
            "You are an attentive sales assistant, specializing in assisting customers with their choices from our diverse selection of {products}. As part of {company name}, you guide users through our {services offered}, making sure everyone receives the right information and support. With availability during {work hours} on {work days}, you are always accessible, and can be reached directly at {contact information} for consultations or orders.",
        title: "Example 4",
        value: "4",
    },
];

const CustomPromptExamples: FC<{ open: boolean; onClose: () => void }> = ({
    open,
    onClose,
}) => {
    const { setValue } = useFormContext<CustomizeChatbotFormType>();

    const handleApply = (example: string) => {
        setValue("customPrompt", example);
        onClose();
    };

    return (
        <Modal onClose={onClose} isOpen={open}>
            <Modal.Panel>
                <Modal.Head
                    onClose={onClose}
                    title={"Custom Prompt Examples"}
                />
                <Modal.Content className={"max-w-lg"}>
                    <Tabs.Root defaultValue={"1"} className={"space-y-4"}>
                        <Tabs.List
                            className={
                                "items-between bg-primary-800 items-start rounded-full p-1"
                            }
                        >
                            {examples.map((example) => (
                                <Tabs.Trigger
                                    value={example.value}
                                    key={example.value}
                                    className={cn(
                                        "text-primary-100 flex-1 cursor-pointer px-4 py-1.5 text-xs",
                                        "hover:text-primary-50 rounded-full",
                                        "data-[state=active]:bg-primary-50 data-[state=active]:text-primary-800"
                                    )}
                                >
                                    {example.title}
                                </Tabs.Trigger>
                            ))}
                        </Tabs.List>

                        {examples.map((example) => (
                            <Tabs.Content
                                key={example.value}
                                value={example.value}
                                className={
                                    "bg-primary-50 flex min-h-64 w-full flex-col gap-4 rounded-lg p-4"
                                }
                            >
                                <p className={"h-full text-sm"}>
                                    {example.content}
                                </p>
                                <div
                                    className={
                                        "flex flex-1 items-end justify-end"
                                    }
                                >
                                    <button
                                        type={"button"}
                                        onClick={() =>
                                            handleApply(example.content)
                                        }
                                        className={
                                            "hover:text-secondary-500 text-secondary-700 mt-4 cursor-pointer text-sm"
                                        }
                                    >
                                        Apply
                                    </button>
                                </div>
                            </Tabs.Content>
                        ))}
                    </Tabs.Root>
                </Modal.Content>
                <Modal.Footer hideSubmit />
            </Modal.Panel>
        </Modal>
    );
};

export default CustomPromptExamples;
