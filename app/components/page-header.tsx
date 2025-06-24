import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export type PageHeaderProps = {
    className?: string;
    title: string;
    titleClassName?: string;
    description: string;
    children?: ReactNode;
};

const PageHeader = (props: PageHeaderProps) => {
    return (
        <div
            className={twMerge(
                "flex items-center justify-between",
                props.className
            )}
        >
            <div className="w-3/5 space-y-2 md:w-1/2 xl:w-2/5">
                <h2
                    className={twMerge(
                        "text-primary-950 text-lg font-medium lg:text-xl",
                        props.titleClassName
                    )}
                >
                    {props.title}
                </h2>

                <p className="text-xs text-gray-500 lg:text-sm">
                    {props.description}
                </p>
            </div>

            {props.children}
        </div>
    );
};

export default PageHeader;
