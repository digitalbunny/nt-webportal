import { ArrowLongRightIcon } from "@heroicons/react/24/outline";
import Card from "~/components/card";
import type { FC } from "react";
import { Link } from "react-router";

export interface FeatureCardProps {
    content: string;
    posterImageUrl: string;
    title: string;
}

const FeatureCard: FC<FeatureCardProps> = ({
    content,
    posterImageUrl,
    title,
}) => {
    return (
        <Card
            className={
                "flex flex-col justify-between gap-3 rounded-3xl border-[#E0EDE2] bg-white p-3.5"
            }
        >
            <div className={"space-y-3"}>
                <img
                    src={posterImageUrl}
                    alt={title}
                    className={
                        "h-48 w-full rounded-xl object-cover object-center"
                    }
                />
                <h3 className={"text-primary-950 pr-2 text-base font-bold"}>
                    {title}
                </h3>
                <p className="text-content/60 line-clamp-3 overflow-hidden text-left text-base">
                    {content}
                </p>
            </div>
            <Link
                to={"/dashboard/ai-chatbot/new"}
                className={
                    "center text-secondary-500 border-secondary-500 mt-2 gap-2 rounded-lg border py-2"
                }
            >
                <p className={"text-sm"}>Create Chatbot</p>
                <ArrowLongRightIcon className={"size-6"} />
            </Link>
        </Card>
    );
};

export default FeatureCard;
