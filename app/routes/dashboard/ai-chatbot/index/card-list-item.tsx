import {
    ConnectIcon,
    FlagIcon,
    RingSpinnerIcon,
    ShareIcon2,
    TrashIcon,
} from "~/components/icons";
import type { FC, ReactNode } from "react";
import Card from "~/components/card";
import type { ChatbotType } from "~/routes/dashboard/ai-chatbot/resources";
import { cn } from "~/utils";
import IconButton from "~/components/buttons/icon-button";
import { Link } from "react-router";
import { useDeleteChatbot } from "~/routes/dashboard/ai-chatbot/delete/$chatbotId";
import { useNavigationState } from "r3-utils/hooks";

const CardListItem: FC<ChatbotType> = (chatbot) => {
    const { handleDelete } = useDeleteChatbot();
    const { isBusy, headingLocation } = useNavigationState();

    const isDeletingChatbot =
        isBusy && headingLocation?.includes(chatbot.chatbotId);

    const dataList: Array<{ icon: ReactNode; count: number; label: string }> = [
        {
            count: 0,
            icon: <FlagIcon className="size-3.5" />,
            label: "Flagged messages",
        },
        {
            count: 0,
            icon: <ConnectIcon className="size-3.5" />,
            label: "Active Integrations",
        },
    ];

    return (
        <Card
            className={cn(
                "group hover:shadow-secondary-400/50 hover:border-secondary-500 relative block",
                "min-h-36 px-4 transition-all duration-300 ease-linear hover:shadow-xs",
                "flex flex-col justify-between gap-4"
            )}
        >
            <Link
                to={`/dashboard/ai-chatbot/${chatbot.chatbotId}`}
                className="flex items-center gap-3"
            >
                <div
                    className={
                        "flex h-7 w-7 items-center justify-center overflow-clip rounded-full"
                    }
                >
                    <img
                        alt={chatbot.chatbotName}
                        src={chatbot.logoUrl}
                        className={"object-contain object-center"}
                    />
                </div>
                <h1 className="text-xs font-medium">{chatbot.chatbotName}</h1>
            </Link>

            <ul className="space-y-3">
                {dataList.map((item, index) => (
                    <li
                        className="flex items-center gap-2 text-xs text-gray-500"
                        key={index}
                    >
                        {item.icon}
                        <span>{item.count}</span>
                        <span>{item.label}</span>
                    </li>
                ))}
            </ul>

            <section className="flex justify-end gap-4">
                <div className="text-muted flex items-center gap-2">
                    <IconButton
                        icon={
                            isDeletingChatbot ? (
                                <RingSpinnerIcon />
                            ) : (
                                <TrashIcon
                                    className={"size-3.5 text-red-500"}
                                />
                            )
                        }
                        onClick={() => handleDelete(chatbot.chatbotId)}
                    />
                    <IconButton
                        icon={<ShareIcon2 className={"size-3.5"} />}
                        onClick={() => {}}
                    />
                </div>
            </section>
        </Card>
    );
};

export default CardListItem;
