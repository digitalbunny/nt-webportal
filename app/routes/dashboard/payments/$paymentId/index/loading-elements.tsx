import Card from "~/components/card";
import { SkeletonLoader } from "~/components/loaders";

export const PaymentDetailLoader = () => {
    return (
        <Card className="rounded-lg border-gray-200 px-4">
            <div className="space-y-4">
                {[...Array(5)].map((_, index) => (
                    <div className="grid grid-cols-2 gap-5" key={index}>
                        <SkeletonLoader className="h-5 rounded-md" />
                        <SkeletonLoader className="h-5 rounded-md" />
                    </div>
                ))}
            </div>
        </Card>
    );
};

export const PaymentBreakDownLoader = () => {
    return (
        <Card className="rounded-lg border-gray-200 px-4">
            <SkeletonLoader className="mb-4 h-5 rounded-md" />

            <div className="grid grid-cols-2 gap-10 py-3">
                <SkeletonLoader className="h-5 rounded-md" />
                <SkeletonLoader className="h-5 rounded-md" />
            </div>
            <div className="divide-y divide-gray-200">
                {[...Array(3)].map((_, index) => (
                    <div className="grid grid-cols-2 gap-10 py-3" key={index}>
                        <SkeletonLoader className="h-5 rounded-md" />
                        <SkeletonLoader className="h-5 rounded-md" />
                    </div>
                ))}
            </div>
        </Card>
    );
};
