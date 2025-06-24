import { twMerge } from "tailwind-merge";

export type ActionCardProps = {
    className?: string;
    title: string;
    titleClassName?: string;
    description: string;
    icon: React.ReactNode;
    children: React.ReactNode;
};

const ActionCard = (props: ActionCardProps) => {
    return (
        <div
            className={twMerge(
                "relative space-y-5 overflow-hidden rounded-lg border border-gray-200 p-6",
                props.className
            )}
        >
            <img
                src="/wire-grid.svg"
                alt="grid"
                className="absolute -top-10 -right-10 h-40 text-red-400"
            />

            {props.icon}
            <div className="space-y-1">
                <h5
                    className={twMerge(
                        "text-secondary-600 font-medium",
                        props.titleClassName
                    )}
                >
                    {props.title}
                </h5>
                <p className="text-xs text-gray-500">{props.description}</p>
            </div>
            {props.children}
        </div>
    );
};

export default ActionCard;
