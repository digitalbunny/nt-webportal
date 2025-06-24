import { cn } from "~/utils";
import { DotsVerticalIcon } from "~/components/icons";

type SimulatorProps = {
    className?: string;
    content: string;
    label?: string;
};

const MobileSimulator = ({ className, content, label }: SimulatorProps) => {
    return (
        <div
            className={cn(
                "relative overflow-hidden rounded-t-[20px]",
                className
            )}
        >
            <section className="from-primary-900/50 to-secondary-300 absolute inset-0 rounded-t-[16px] bg-gradient-to-br" />
            <section className="relative z-10 m-1 rounded-t-[16px] bg-white">
                <div className="flex items-center justify-between gap-4 border-b border-gray-200 p-4">
                    <h4 className="text-sm font-medium">
                        {label?.length != 0 ? label : "Notify Africa"}
                    </h4>
                    <DotsVerticalIcon />
                </div>

                <div className="flex min-h-[20rem] flex-col overflow-scroll px-4 py-5">
                    <div
                        className={cn(
                            "from-secondary-300 via-secondary-200 to-secondary-100 bg-gradient-to-br",
                            "w-5/6 truncate rounded-t-3xl rounded-br-3xl rounded-bl-none p-3 text-xs text-wrap"
                        )}
                    >
                        {content?.length !== 0
                            ? content
                            : "Your message will be displayed here"}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default MobileSimulator;
