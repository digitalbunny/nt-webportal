import Card from "~/components/card";
import { SkeletonLoader } from "~/components/loaders";

const FAQListLoading = () => {
    return (
        <div className={"space-y-8"}>
            <div className={"space-y-1"}>
                <SkeletonLoader className={"h-4 w-28"} />
                <SkeletonLoader className={"h-4 w-36"} />
            </div>

            {[...Array(10)].map((_, i) => (
                <Card key={i} className={"p-4"}>
                    <div
                        className={"mb-3 flex w-full items-center justify-end"}
                    >
                        <div className={"flex gap-2"}>
                            <SkeletonLoader className={"size-6"} />
                            <SkeletonLoader className={"size-6"} />
                        </div>
                    </div>
                    <div className={"mb-3 space-y-1"}>
                        <SkeletonLoader className={"h-6 w-[80%]"} />
                    </div>
                    <div className={"space-y-1"}>
                        <SkeletonLoader className={"h-4 w-full"} />
                        <SkeletonLoader className={"h-4 w-full"} />
                        <SkeletonLoader className={"h-4 w-full"} />
                        <SkeletonLoader className={"h-4 w-32"} />
                    </div>
                </Card>
            ))}
        </div>
    );
};

export default FAQListLoading;
