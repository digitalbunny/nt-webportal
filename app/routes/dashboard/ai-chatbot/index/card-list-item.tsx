import { RingSpinnerIcon, ShareIcon2, TrashIcon } from "~/components/icons";
import Card from "~/components/card";
import type { ChatbotType } from "~/routes/dashboard/ai-chatbot/resources";
import type { FC } from "react";
import IconButton from "~/components/buttons/icon-button";
import { Link } from "react-router";
import { useDeleteChatbot } from "~/routes/dashboard/ai-chatbot/delete/$chatbotId";
import { useNavigationState } from "r3-utils/hooks";

const CardListItem: FC<ChatbotType> = (chatbot) => {
    const { handleDelete } = useDeleteChatbot();
    const { isBusy, headingLocation } = useNavigationState();

    const isDeletingChatbot =
        isBusy && headingLocation?.includes(chatbot.chatbotId);

    return (
        <div className={"group relative"}>
            <div
                className={`absolute top-2 right-2 z-10 flex items-center gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100`}
            >
                <IconButton
                    icon={
                        isDeletingChatbot ? (
                            <RingSpinnerIcon />
                        ) : (
                            <TrashIcon className={"text-red-500"} />
                        )
                    }
                    onClick={() => handleDelete(chatbot.chatbotId)}
                />
                <IconButton
                    icon={<ShareIcon2 className={"size-3.5"} />}
                    onClick={() => {}}
                />
            </div>
            <Link
                to={`/dashboard/ai-chatbot/${chatbot.chatbotId}`}
                className={"block"}
            >
                <Card className="hover:shadow-secondary-400/50 hover:border-secondary-500 relative flex aspect-video transform flex-col justify-around space-y-4 rounded-lg px-4 py-2 transition-all duration-300 ease-in-out hover:scale-[1] hover:shadow-md">
                    <div
                        className={
                            "flex h-16 w-16 items-center justify-center overflow-clip rounded-full bg-white p-2"
                        }
                    >
                        <img
                            alt={chatbot.chatbotName}
                            src={chatbot.logoUrl}
                            className={"object-contain object-center"}
                        />
                    </div>
                    <h1 className="text-lg font-semibold">
                        {chatbot.chatbotName}
                    </h1>
                </Card>
            </Link>
        </div>
    );
};

export default CardListItem;
