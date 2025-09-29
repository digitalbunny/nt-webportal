import Card from "~/components/card";
import { SkeletonLoader } from "~/components/loaders";

const ChatbotListLoading = () => {
    return (
        <>
            {[...Array(4)].map((_, index) => (
                <Card
                    key={index}
                    className="flex aspect-video flex-col justify-around space-y-4 rounded-lg p-4"
                >
                    <SkeletonLoader className="size-12 rounded-full" />
                    <SkeletonLoader className="h-6 w-32" />
                </Card>
            ))}
        </>
    );
};

export default ChatbotListLoading;
