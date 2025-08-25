import { SkeletonLoader } from "~/components/loaders";

const ConversationListLoading = () => {
    return (
        <div className={"flex h-full flex-col overflow-y-scroll"}>
            {[...Array(12)].map((index) => (
                <div
                    key={index}
                    className={
                        "flex w-full flex-shrink-0 cursor-pointer items-start gap-2 p-4"
                    }
                >
                    <div className={"relative"}>
                        <SkeletonLoader className={"size-11 rounded-full"} />
                    </div>
                    <div className={"flex w-full flex-col gap-2"}>
                        <div className={"flex flex-col gap-1"}>
                            <SkeletonLoader className={"w-24"} />
                            <SkeletonLoader className={"w-full"} />
                        </div>
                        <div>
                            <SkeletonLoader className={"w-20"} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ConversationListLoading;
