import type { UniqueIdentifier } from "@dnd-kit/core";

export type DraggableElement = {
    id: UniqueIdentifier;
    [key: string]: string | number | unknown;
};

export type NotifyDndContextType<T extends DraggableElement> = {
    activeId: UniqueIdentifier | null;
    droppedElements: T[];
    remove: (id: UniqueIdentifier) => void;
};
