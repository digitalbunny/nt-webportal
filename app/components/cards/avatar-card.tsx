import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export type AvatarCardProps = {
    title: string;
    titleClassName?: string;
    description: string;
    avatar: ReactNode;
    size?: number;
    children?: React.ReactNode;
    className?: string;
};

const AvatarCard = (props: AvatarCardProps) => {
    return (
        <div
            className={twMerge(
                "flex items-center justify-between gap-4",
                props.className
            )}
        >
            <div className="flex items-center gap-4">
                {props.avatar}

                <div className="flex-1 space-y-0.5">
                    <h5
                        className={twMerge(
                            "text-sm font-medium",
                            props.titleClassName
                        )}
                    >
                        {props.title}
                    </h5>
                    <p className="text-xs text-gray-500">{props.description}</p>
                </div>
            </div>
            {props.children}
        </div>
    );
};

export default AvatarCard;
