import { SkeletonLoader } from "~/components/loaders";

export const PaymentPlanLoader = () => {
    return (
        <div className="flex flex-col justify-between space-y-8 rounded-xl border border-gray-200 bg-gray-50 p-5">
            <div className="space-y-2">
                <SkeletonLoader className="w-1/3" />
                <SkeletonLoader className="h-6 w-1/2" />
            </div>

            <div className="space-y-2">
                <SkeletonLoader className="h-6 w-1/2" />
                <SkeletonLoader className="w-1/3" />
            </div>

            <div className="space-y-2">
                {[...Array(3)].map((_, index) => (
                    <div className="flex justify-between" key={index}>
                        <SkeletonLoader className="w-1/4" />
                        <SkeletonLoader className="w-1/4" />
                    </div>
                ))}
            </div>
        </div>
    );
};
