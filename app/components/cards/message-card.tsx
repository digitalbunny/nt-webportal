import Markdown from "react-markdown";
import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type MessageCardProps = {
    className?: string;
    text: string;
    textClassName?: string;
    children?: ReactNode;
    reverse?: boolean;
    style?: React.CSSProperties; // Changed from string to React.CSSProperties
};

const MessageCard = (props: MessageCardProps) => {
    const { reverse, className, textClassName, text, children, style } = props; // Destructure style

    const bubbleClass = twMerge(
        "rounded-xl border border-gray-200 p-3 font-sans text-sm text-gray-800",
        reverse ? "rounded-br-none" : "rounded-bl-none",
        textClassName
    );

    return (
        <div
            className={twMerge(
                "flex gap-4",
                reverse && "flex-row-reverse",
                className
            )}
        >
            <div className="flex-1 space-y-2">
                <div className={bubbleClass} style={style}>
                    <Markdown>{text}</Markdown>
                </div>
                {children}
            </div>
        </div>
    );
};

export default MessageCard;
