import { SkeletonLoader } from "~/components/loaders";

const HomeLoadingElement = () => {
    return (
        <div className="flex flex-wrap gap-4 xl:flex-nowrap">
            <div className="grow space-y-5">
                <SkeletonLoader className="w-40" />

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {[...Array(4)].map((_, index) => (
                        <div
                            className="space-y-5 rounded-xl border border-gray-200 p-4"
                            key={index}
                        >
                            <div className="space-y-2">
                                <SkeletonLoader className="w-1/3" />
                                <SkeletonLoader className="w-1/4" />
                            </div>
                            <SkeletonLoader className="w-3/5" />
                        </div>
                    ))}
                </div>
            </div>
            <div className="w-full xl:w-1/4">
                <div className="flex h-full flex-col justify-between gap-4 rounded-xl border border-gray-200 p-4">
                    <div className="space-y-2">
                        <SkeletonLoader className="w-24" />
                        <SkeletonLoader className="w-40" />
                    </div>
                    <SkeletonLoader className="w-40" />
                </div>
            </div>
        </div>
    );
};

export default HomeLoadingElement;
