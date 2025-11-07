import { cn } from "~/utils";
import { SkeletonLoader } from "~/components/loaders";

const FormListItemLoader = ({ count = 4 }: { count?: number }) => {
    return (
        <ul className="space-y-4">
            {[...Array(count)].map((_, index) => (
                <li
                    className={cn(
                        "flex flex-nowrap items-center gap-2",
                        "rounded-lg border border-zinc-200 p-3"
                    )}
                    key={index}
                >
                    <section className="flex w-full items-center gap-4 md:w-3/5">
                        <SkeletonLoader className="h-32 w-1/4 rounded-lg" />

                        <div className="flex-1 space-y-3">
                            <SkeletonLoader className="h-5 w-40" />
                            <SkeletonLoader className="h-8 w-3/4" />
                            <SkeletonLoader className="h-5 w-3/4" />
                        </div>
                    </section>

                    <section className="flex w-full justify-around gap-4 md:w-2/5">
                        <SkeletonLoader className="h-16 w-16" />
                        <SkeletonLoader className="h-16 w-16" />
                        <SkeletonLoader className="h-16 w-16" />
                    </section>
                </li>
            ))}
        </ul>
    );
};

export default FormListItemLoader;
