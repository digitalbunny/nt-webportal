import GridSvg from "~/components/patterns/grid-svg";
import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export type ChatSupportCardProps = {
    className?: string;
    title: string;
    titleClassName?: string;
    icon: ReactNode;
    children?: ReactNode;
};

const ChatSupportCard = (props: ChatSupportCardProps) => {
    return (
        <div
            className={twMerge(
                "bg-secondary-300 relative space-y-5 overflow-hidden rounded-lg p-6",
                props.className
            )}
        >
            <div className="absolute -right-8 -bottom-16 z-10 h-40">
                <GridSvg className="h-full w-full text-neutral-900" />
            </div>

            <div className="absolute inset-x-0 -bottom-5 z-20 flex justify-end">
                {props.children}
            </div>

            <div className="w-1/2 space-y-4">
                {props.icon}
                <h5
                    className={twMerge(
                        "text-lg font-bold text-gray-800",
                        props.titleClassName
                    )}
                >
                    {props.title}
                </h5>
            </div>
        </div>
    );
};

export default ChatSupportCard;
