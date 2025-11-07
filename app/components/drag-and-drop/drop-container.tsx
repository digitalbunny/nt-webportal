import { cn } from "~/utils";
import type { ReactNode } from "react";
import { useDroppable } from "@dnd-kit/core";

export type DropContainerProps = {
    children: ReactNode;
    className?: string;
    id?: string;
};

const DropContainer = ({
    children,
    className,
    id = "dropZone",
}: DropContainerProps) => {
    const { isOver, setNodeRef } = useDroppable({
        id: id,
    });

    return (
        <div
            ref={setNodeRef}
            className={cn(
                "border border-gray-200",
                className,
                isOver ? "border-secondary-600" : undefined
            )}
        >
            {children}
        </div>
    );
};

export default DropContainer;
