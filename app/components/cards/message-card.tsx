import Avatar, { type AvatarProps } from "~/components/avatar";
import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type MessageCardProps = AvatarProps & {
    className?: string;
    text: string;
    textClassName?: string;
    children?: ReactNode;
    reverse?: boolean;
};

const MessageCard = (props: MessageCardProps) => {
    return (
        <div
            className={twMerge(
                "flex gap-4",
                props.reverse && "flex-row-reverse",
                props.className
            )}
        >
            <Avatar name={props.name} url={props.url} size={props.size} />
            <div className="flex-1 space-y-2">
                <div
                    className={twMerge(
                        "rounded-lg border border-gray-200 p-3 font-sans text-sm text-gray-800",
                        props.textClassName
                    )}
                >
                    {props.text}
                </div>
                {props.children}
            </div>
        </div>
    );
};

export default MessageCard;
