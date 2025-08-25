import { ChevronDownIcon, MapPinIcon } from "@heroicons/react/24/outline";
import { Accordion } from "~/components/accordion";
import { ClockIcon } from "@heroicons/react/16/solid";
import { cn } from "~/utils";

const SessionDetails = () => {
    const sessionData = [
        {
            icon: "🇹🇿",
            label: "Country",
            value: "Tanzania",
        },
        {
            icon: <MapPinIcon className="size-4 text-gray-500" />,
            label: "Location",
            value: "Dar es Salaam",
        },
        {
            icon: <ClockIcon className="size-4 text-gray-500" />,
            label: "Time",
            value: "02:58PM, 19 Jun 2025",
        },
        {
            icon: (
                <div className="flex size-4 items-center justify-center rounded bg-gray-500 font-mono text-[8px] text-white">
                    IP
                </div>
            ),
            label: "IP Address",
            value: "196.46.130.34",
        },
        {
            icon: <div className="h-5 w-5 text-gray-500">🍎</div>,
            label: "Device",
            value: "Mac",
        },
        {
            icon: (
                <div className="h-5 w-5 rounded-full bg-gradient-to-r from-red-500 via-green-500 via-yellow-500 to-blue-500"></div>
            ),
            label: "Browser",
            value: "Chrome",
        },
    ];

    return (
        <Accordion.Item
            value="session-details"
            className="border-b border-gray-200"
        >
            <Accordion.Trigger
                className={cn(
                    "flex w-full items-center justify-between p-4",
                    "text-black"
                )}
            >
                <p className="text-base leading-6 font-semibold tracking-[0.15px] text-black">
                    Session Details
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
                <div className="space-y-3">
                    {sessionData.map((item, index) => (
                        <div
                            key={index}
                            className="flex w-full justify-between gap-4"
                        >
                            <div className={"w-1/3 text-sm font-medium"}>
                                {item.label}
                            </div>
                            <div className="item-center flex w-2/3 gap-2">
                                <div className="flex h-5 w-5 items-center justify-center">
                                    {typeof item.icon === "string" ? (
                                        <span className="text-sm">
                                            {item.icon}
                                        </span>
                                    ) : (
                                        item.icon
                                    )}
                                </div>
                                <span className="text-sm text-gray-900">
                                    {item.value}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </Accordion.Content>
        </Accordion.Item>
    );
};

export default SessionDetails;
