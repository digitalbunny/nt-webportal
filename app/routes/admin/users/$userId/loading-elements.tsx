import { SkeletonLoader } from "~/components/loaders";

const UserDetailLoader = () => {
    return (
        <div className="flex h-full flex-wrap lg:flex-nowrap">
            <div className="min-h-full w-1/4 space-y-8 overflow-y-scroll border-r border-gray-200 p-5">
                <SkeletonLoader className="mx-auto h-8 w-3/5" />

                <SkeletonLoader className="mx-auto size-16 rounded-full" />

                <div className="flex flex-col items-center gap-2">
                    <SkeletonLoader className="w-1/3" />
                    <SkeletonLoader className="w-1/3" />
                    <SkeletonLoader className="w-1/5" />
                    <SkeletonLoader className="w-3/5" />
                </div>

                {[...Array(2)].map((_, i) => (
                    <div className="space-y-5" key={i}>
                        <SkeletonLoader className="h-5 w-1/2" />

                        <div className="space-y-4">
                            {[...Array(3)].map((_, j) => (
                                <div className="space-y-2" key={j}>
                                    <SkeletonLoader className="h-2 w-1/4" />
                                    <SkeletonLoader className="h-4 w-1/2" />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="min-h-full w-3/4 space-y-8 overflow-y-scroll p-5">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {[...Array(4)].map((_, i) => (
                        <div
                            className="flex h-40 flex-col justify-between rounded-lg border border-gray-200 p-5"
                            key={i}
                        >
                            <div className="space-y-3">
                                <SkeletonLoader className="w-3/5" />
                                <SkeletonLoader className="h-8 w-1/2" />
                            </div>

                            <SkeletonLoader className="w-1/2" />
                        </div>
                    ))}
                </div>

                <div className="space-y-5">
                    <SkeletonLoader className="w-1/3" />

                    <div className="space-y-2 rounded-lg border border-gray-200 p-3">
                        {[...Array(6)].map((_, i) => (
                            <div className="grid grid-cols-5 gap-5" key={i}>
                                <SkeletonLoader className="h-8 w-full" />
                                <SkeletonLoader className="h-8 w-full" />
                                <SkeletonLoader className="h-8 w-full" />
                                <SkeletonLoader className="h-8 w-full" />
                                <SkeletonLoader className="h-8 w-full" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDetailLoader;
