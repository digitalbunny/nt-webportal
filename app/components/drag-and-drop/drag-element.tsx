import { cn } from "~/utils";
import { DragDropIcon } from "~/components/icons";
import type { ReactNode } from "react";
import { useDraggable } from "@dnd-kit/core";

export type DraggableElementProps = {
    className?: string;
    children: ReactNode;
    id: string;
};

const DraggableElement = ({
    className,
    children,
    id,
}: DraggableElementProps) => {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: id,
    });

    const style = transform
        ? {
              transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
          }
        : undefined;

    return (
        <button
            type="button"
            className={cn("flex items-center gap-3 cursor-pointer", className)}
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
        >
            <DragDropIcon className="size-4" />
            {children}
        </button>
    );
};

export default DraggableElement;
