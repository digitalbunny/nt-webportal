import type { BusinessType } from "~/routes/dashboard/whatsapp-business/resources";
import { type FC } from "react";
import { generateAvatar } from "r3-utils/utils";
import { Link } from "react-router";
import { SkeletonLoader } from "~/components/loaders";

const BusinessCard: FC<BusinessType> = (business) => {
    return (
        <Link
            to={String(business.id)}
            className={
                "hover:border-secondary-500 hover:shadow-secondary-500/50 border-primary-100 hover:glow space-y-2 rounded-lg border p-4"
            }
        >
            <div className={"items-between items-start"}>
                <img
                    alt={business.name}
                    src={business.logo || generateAvatar(business.name)}
                    className={
                        "size-10 rounded-full object-cover object-center"
                    }
                />
                <div
                    className={"bg-secondary-900 center rounded-full p-1 px-2"}
                >
                    <p className={"text-[10px] font-medium text-white"}>
                        {business.conversationCount} Chats
                    </p>
                </div>
            </div>
            <div className={"space-y-2"}>
                <p className={"text-lg font-semibold"}>{business.name}</p>
                <div className={"text-sm"}>
                    <div className={"flex gap-2"}>
                        <p className={"text-gray-500"}>Phone:</p>
                        <p className={"text-gray-400"}>
                            {business.phoneNumber}
                        </p>
                    </div>
                    <div className={"flex gap-2"}>
                        <p className={"text-gray-500"}>Company:</p>
                        <p className={"text-gray-400"}>
                            {business.companyName}
                        </p>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default BusinessCard;

export const BusinessCardLoading = () => {
    return (
        <div className={"grid grid-cols-4 gap-8"}>
            {Array.from({ length: 4 }).map((_, index) => (
                <div
                    key={index}
                    className={
                        "border-primary-100 space-y-2 rounded-lg border p-4"
                    }
                >
                    <div className={"items-between items-start"}>
                        <SkeletonLoader className={"size-10 rounded-full"} />
                        <SkeletonLoader className={"h-6 w-12 rounded-full"} />
                    </div>
                    <div className={"space-y-2"}>
                        <SkeletonLoader className={"w-44"} />
                        <div className={"text-sm"}>
                            <SkeletonLoader className={"w-32"} />
                            <SkeletonLoader className={"w-32"} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};
