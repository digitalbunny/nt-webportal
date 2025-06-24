import {
    type MessageBoxIntent,
    MessageBoxVariants,
} from "~/components/message-box/type";
import Card from "~/components/card";
import { cva } from "class-variance-authority";
import MessageBoxContent from "~/components/message-box/message-content";
import MessageBoxHeader from "~/components/message-box/message-header";
import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export type MessageBoxProps = {
    className?: string;
    children: ReactNode;
    intent: MessageBoxIntent;
};

const MessageBox = ({ className, children, intent }: MessageBoxProps) => {
    function getMessageBoxVariants() {
        return cva(
            "p-4",
            MessageBoxVariants
        )({
            intent: intent,
        });
    }

    return (
        <Card className={twMerge(getMessageBoxVariants(), className)}>
            {children}
        </Card>
    );
};

MessageBox.Content = MessageBoxContent;
MessageBox.Header = MessageBoxHeader;

export default MessageBox;
