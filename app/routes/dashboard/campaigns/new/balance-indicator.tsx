import {
    CheckIcon,
    ExclamationTriangleIcon,
    RefreshIcon,
} from "~/components/icons";
import { type ReactNode, useEffect, useState } from "react";
import { cn } from "~/utils/cn";
import MessageBox from "~/components/message-box";
import type { MessageBoxIntent } from "~/components/message-box/type";

import BasicButton from "~/components/buttons/basic-button";

type BalanceIndicatorProps = {
    balance?: number;
    totalMessages: number;
    onRefresh?: () => void;
    isRefreshing?: boolean;
};

type Theme = {
    intent: MessageBoxIntent;
    icon: ReactNode;
    className: string;
};

const BalanceIndicator = ({
    balance,
    totalMessages,
    onRefresh,
    isRefreshing = false,
}: BalanceIndicatorProps) => {
    const [theme, setTheme] = useState<Theme>();

    const isLoading = balance === undefined && !isRefreshing;
    const currentBalance = balance ?? 0;
    const hasLowMessages = totalMessages > currentBalance;

    useEffect(() => {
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
    }, [hasLowMessages]);

    return (
        <MessageBox
            intent={theme?.intent ?? "info"}
            className="relative space-y-2 rounded-lg"
        >
            {onRefresh && (
                <div className="absolute top-3 right-3">
                    <BasicButton
                        type="button"
                        intent="ghost"
                        onClick={onRefresh}
                        loading={isRefreshing}
                        className="rounded-md border-0 p-1.5 hover:border-0 hover:bg-gray-100 focus:ring-0"
                        title="Refresh balance"
                    >
                        <RefreshIcon
                            className={cn(
                                "size-4 text-gray-600",
                                isRefreshing && "animate-spin"
                            )}
                        />
                    </BasicButton>
                </div>
            )}

            <MessageBox.Header
                title={
                    isLoading
                        ? "Loading balance..."
                        : hasLowMessages
                          ? "Low message balance"
                          : "You're good to go"
                }
                leading={
                    !isLoading &&
                    theme && (
                        <div
                            className={cn(
                                "rounded p-1 text-white",
                                theme.className
                            )}
                        >
                            {theme.icon}
                        </div>
                    )
                }
            />
            <MessageBox.Content className="space-y-1">
                {isLoading ? (
                    <p>Fetching your message balance...</p>
                ) : (
                    <>
                        <p>
                            You need {totalMessages} messages, and you have{" "}
                            {currentBalance} available.
                        </p>

                        {hasLowMessages ? (
                            <p>
                                Please consider to top up your messages to
                                ensure successful delivery
                            </p>
                        ) : (
                            <p>You&apos;re all set to launch your campaign.</p>
                        )}
                    </>
                )}
            </MessageBox.Content>
        </MessageBox>
    );
};

export default BalanceIndicator;
