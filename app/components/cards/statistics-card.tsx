import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type CardProps = {
    className?: string;
    title: string;
    titleClassName?: string;
    value: string | number;
    unit?: string;
    icon: ReactNode;
    children?: ReactNode;
};

const StatisticsCard = (props: CardProps) => {
    return (
        <div
            className={twMerge(
                "flex flex-col justify-between gap-4 rounded-lg border border-gray-200 p-6 text-gray-500",
                props.className
            )}
        >
            <section className="flex items-start gap-4">
                {props.icon}
                <div className="space-y-2">
                    <h5
                        className={twMerge(
                            "text-xs 2xl:text-sm",
                            props.titleClassName
                        )}
                    >
                        {props.title}
                    </h5>

                    <div className="flex items-end gap-1 font-medium">
                        <span className="text-2xl font-semibold text-neutral-800">
                            {props.value}
                        </span>
                        <span>{props.unit}</span>
                    </div>
                </div>
            </section>
            {props.children}
        </div>
    );
};

export default StatisticsCard;
