import GridSvg from "~/components/patterns/grid-svg";
import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export type ChatBubbleCardProps = {
    className?: string;
    children?: ReactNode;
};

const ChatBubbleCard = (props: ChatBubbleCardProps) => {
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

            <div className="absolute inset-x-0 bottom-0 z-20 flex justify-end">
                <img
                    src="/images/agent.png"
                    alt="notify-africa-agent"
                    className="h-auto w-28"
                />
            </div>
        </div>
    );
};

export default ChatBubbleCard;
