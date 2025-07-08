import Card from "~/components/card";
import { SkeletonLoader } from "~/components/loaders";

export const ContactCardlLoader = () => {
    return (
        <div className="space-y-2">
            {[...Array(4)].map((_, index) => (
                <Card
                    className="flex justify-between gap-5 px-5 py-2"
                    key={index}
                >
                    <div className="flex w-4/5 items-center gap-5">
                        <SkeletonLoader className="h-12 w-12 rounded-full" />
                        <div className="flex-1 space-y-2">
                            <SkeletonLoader className="h-4 w-1/3 rounded-md" />
                            <SkeletonLoader className="h-4 w-4/5 rounded-md" />
                        </div>
                    </div>
                    <div className="flex flex-col justify-center">
                        <SkeletonLoader className="h-8 w-4 rounded-md" />
                    </div>
                </Card>
            ))}
        </div>
    );
};
