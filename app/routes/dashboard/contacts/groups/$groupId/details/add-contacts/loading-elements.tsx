import Card from "~/components/card";
import { SkeletonLoader } from "~/components/loaders";

const ContactCardlLoader = () => {
    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[...Array(10)].map((_, index) => (
                <Card className="flex items-center gap-5 px-4 py-2" key={index}>
                    <SkeletonLoader className="size-12 rounded-full" />
                    <div className="flex-1 space-y-2">
                        <SkeletonLoader className="h-4 w-1/3 rounded-md" />
                        <SkeletonLoader className="h-4 w-4/5 rounded-md" />
                    </div>
                </Card>
            ))}
        </div>
    );
};

export default ContactCardlLoader;
