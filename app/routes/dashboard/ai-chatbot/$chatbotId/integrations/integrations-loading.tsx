import Card from "~/components/card";
import { SkeletonLoader } from "~/components/loaders";

const IntegrationsLoading = () => {
    return (
        <div className={"space-y-12"}>
            <div className={"space-y-8"}>
                <div className={"flex flex-col gap-2"}>
                    <SkeletonLoader className={"h-6 w-32"} />
                    <SkeletonLoader className={"h-4 w-96"} />
                </div>
                <div className="flex gap-2">
                    <SkeletonLoader className={"h-8 w-24 rounded-full"} />
                    <SkeletonLoader className={"h-8 w-24 rounded-full"} />
                </div>

                <div className="mt-6">
                    <div
                        className={"relative w-96 rounded-2xl bg-zinc-100 p-1"}
                    >
                        <div
                            className={"flex items-center justify-between p-2"}
                        >
                            <SkeletonLoader className={"h-4 w-48"} />
                            <SkeletonLoader className={"size-4"} />
                        </div>

                        <div
                            className={
                                "flex h-36 flex-col justify-center space-y-1 rounded-b-2xl bg-white p-4"
                            }
                        >
                            <SkeletonLoader className={"h-4 w-full"} />
                            <SkeletonLoader className={"h-4 w-full"} />
                            <SkeletonLoader className={"h-4 w-24"} />
                        </div>
                    </div>
                </div>
            </div>
            <div className={"flex flex-col space-y-8"}>
                <SkeletonLoader className={"h-6 w-32"} />
                <div className={"grid grid-cols-3 gap-4"}>
                    {Array.from({ length: 2 }).map((_, index) => (
                        <Card
                            key={index}
                            className={
                                "flex flex-col justify-around space-y-2 rounded-lg p-4"
                            }
                        >
                            <SkeletonLoader
                                className={"size-10 rounded-full"}
                            />
                            <SkeletonLoader className={"h-6 w-32"} />
                            <SkeletonLoader className={"h-4 w-full"} />
                            <div
                                className={"mt-4 border-t border-gray-200 pt-4"}
                            >
                                <SkeletonLoader
                                    className={"h-8 w-24 rounded-full"}
                                />
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default IntegrationsLoading;
