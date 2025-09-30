import Card from "~/components/card";
import { SkeletonLoader } from "~/components/loaders";

const ChatbotListLoading = () => {
    return (
        <>
            {[...Array(4)].map((_, index) => (
                <Card
                    key={index}
                    className="flex aspect-video flex-col justify-around space-y-4 rounded-lg px-4 py-2"
                >
                    <SkeletonLoader className="size-16 rounded-full" />
                    <SkeletonLoader className="h-6 w-32" />
                </Card>
            ))}
        </>
    );
};

export default ChatbotListLoading;
