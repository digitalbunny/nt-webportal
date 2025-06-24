import { CheckIcon, ExclamationTriangleIcon } from "~/components/icons";
import { type ReactNode, useEffect, useState } from "react";
import { cn } from "~/utils/cn";
import Hide from "~/components/hide";
import MessageBox from "~/components/message-box";
import type { MessageBoxIntent } from "~/components/message-box/type";

type BalanceIndicatorProps = {
    balance?: number;
    totalMessages: number;
};

type Theme = {
    intent: MessageBoxIntent;
    icon: ReactNode;
    className: string;
};

const BalanceIndicator = ({
    balance = 0,
    totalMessages,
}: BalanceIndicatorProps) => {
    const [theme, setTheme] = useState<Theme>();

    const difference = balance - totalMessages;
    const hasLowMessages = difference < 5;

    function setThemeContent() {
        if (hasLowMessages) {
            setTheme({
                className: "bg-red-500",
                icon: (
                    <ExclamationTriangleIcon
                        className="size-3"
                        strokeWidth={2.5}
                    />
                ),
                intent: "danger",
            });
        } else {
            setTheme({
                className: "bg-blue-500",
                icon: <CheckIcon className="size-3" strokeWidth={2.5} />,
                intent: "info",
            });
        }
    }

    useEffect(() => {
        setThemeContent();
    }, [balance, totalMessages]);

    return (
        <Hide condition={theme == undefined}>
            <MessageBox
                intent={theme?.intent ?? "default"}
                className="space-y-2 rounded-lg"
            >
                <MessageBox.Header
                    title={
                        hasLowMessages
                            ? "Low message balance"
                            : "Your good to go"
                    }
                    leading={
                        <div
                            className={cn(
                                "rounded p-1 text-white",
                                theme?.className
                            )}
                        >
                            {theme?.icon}
                        </div>
                    }
                />
                <MessageBox.Content className="space-y-1">
                    <p>
                        You need {totalMessages} messages, and you have{" "}
                        {balance} available.
                    </p>

                    {hasLowMessages ? (
                        <p>
                            Please consider to top up your messages to ensure
                            successful delivery
                        </p>
                    ) : (
                        <p>You&rsquo;re all set to launch your campaign.</p>
                    )}
                </MessageBox.Content>
            </MessageBox>
        </Hide>
    );
};

export default BalanceIndicator;
