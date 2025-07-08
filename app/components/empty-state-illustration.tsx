import { cn } from "~/utils";
import type { FC } from "react";

export interface EmptyStateIllustrationProps {
    className?: string;
    illustration?: string;
}

const EmptyStateIllustration: FC<EmptyStateIllustrationProps> = ({
    className,
    illustration = "/empty-states/empty-folder.png",
}) => {
    return (
        <div className={cn("relative", className)}>
            <div
                className={
                    "bg-primary absolute top-0 left-0 size-full rounded-full mix-blend-overlay"
                }
            />
            <img
                src={illustration}
                alt="empty folder"
                className={"size-full"}
            />
        </div>
    );
};

export default EmptyStateIllustration;
