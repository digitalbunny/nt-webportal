import {
    ChevronDownIcon,
    FaceSmileIcon,
    NoSymbolIcon,
} from "@heroicons/react/24/outline";
import { DownloadIcon, TrashIcon } from "~/components/icons";
import { Accordion } from "~/components/accordion";
import { cn } from "~/utils";
import LinkButton from "~/components/buttons/link-button";

const OptionsSection = () => {
    const buttonData = [
        {
            icon: <FaceSmileIcon className={"size-5"} />,
            intent: "ghost",
            onClick: () => console.log("Feedback requested"),
            text: "Request Feedback",
        },
        {
            icon: <DownloadIcon className={"size-5"} />,
            intent: "ghost",
            onClick: () => console.log("Export Chat"),
            text: "Export Chat",
        },
        {
            icon: <TrashIcon className={"size-5"} />,
            intent: "ghost",
            onClick: () => console.log("Delete"),
            text: "Delete",
        },
        {
            icon: <NoSymbolIcon className={"size-5"} />,
            intent: "danger",
            onClick: () => console.log("Block"),
            text: "Block",
        },
    ] as const;

    return (
        <Accordion.Item
            value="option-section"
            className="border-b border-gray-200"
        >
            <Accordion.Trigger
                className={cn(
                    "flex w-full items-center justify-between p-4",
                    "text-black"
                )}
            >
                <p className="text-base leading-6 font-semibold tracking-[0.15px]">
                    Options
                </p>
                <ChevronDownIcon className="size-5 transition-transform duration-200 data-[state=open]:rotate-180" />
            </Accordion.Trigger>

            <Accordion.Content
                className={cn(
                    "flex flex-col items-start justify-center space-y-4 overflow-hidden",
                    "px-0 py-0 data-[state=open]:px-4 data-[state=open]:pb-4",
                    "data-[state=closed]:animate-accordion-up",
                    "data-[state=open]:animate-accordion-down"
                )}
            >
                <div className={"flex w-full flex-col items-center gap-2"}>
                    {buttonData.map((btn, index) => (
                        <LinkButton
                            className={"w-full"}
                            intent={btn.intent}
                            key={index}
                            leftIcon={btn.icon}
                            onClick={btn.onClick}
                        >
                            {btn.text}
                        </LinkButton>
                    ))}
                </div>
            </Accordion.Content>
        </Accordion.Item>
    );
};

export default OptionsSection;
