import { SkeletonLoader } from "~/components/loaders";

const TemplateLoader = () => {
    return (
        <div>
            {[...Array(4)].map((_, index) => (
                <div
                    key={index}
                    className="flex items-center justify-between gap-10 p-3"
                >
                    <div className="grow space-y-3">
                        <SkeletonLoader className={"w-42 py-3"} />
                        <SkeletonLoader className={"flex-1 py-3"} />
                    </div>
                    <div className="flex flex-col items-center space-y-3">
                        <SkeletonLoader className={"w-40 rounded-full p-4"} />
                        <SkeletonLoader className={"w-32 py-2.5"} />
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TemplateLoader;
