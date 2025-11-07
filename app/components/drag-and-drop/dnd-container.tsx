import {
    DndContext,
    type DragEndEvent,
    type DragStartEvent,
    type UniqueIdentifier,
} from "@dnd-kit/core";
import type {
    DraggableElement,
    NotifyDndContextType,
} from "~/components/drag-and-drop/types";
import { arrayMove } from "@dnd-kit/sortable";
import { NotifyDndContext } from "~/components/drag-and-drop/context";
import type { ReactNode } from "react";
import { useState } from "react";

export type DndContainterProps<T> = {
    children: ReactNode;
    id: string;
    collection: T[]
    onChange?: (elements: T[]) => void;
    onDrop?: (element: T) => void;
    allowDuplicates?: boolean
};

const DndContainter = <T extends DraggableElement>({
    allowDuplicates = false,
    children,
    collection,
    id,
    onChange,
    onDrop,
}: DndContainterProps<T>) => {
    const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);
    const [droppedElements, setDroppedElements] = useState<T[]>([]);

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id);
    };

    const handleDragCancel = () => {
        setActiveId(null);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (!over) {
            setActiveId(null);
            return;
        }

        // Check if dropping into the drop zone
        if (over.id === id) {
            const selectedElement = collection.find(el => el.id == active.id)
            if(selectedElement === undefined) return

            const newElement = {
                ...selectedElement,
                id: Math.random().toString(36).substring(2, 10)
            }

            if (allowDuplicates) {
                const updated = [...droppedElements, newElement] as T[];
                setDroppedElements(updated);
                onChange?.(updated);
                onDrop?.(newElement);
            } else {
                const existingItem = droppedElements.find(
                    (item) => item.id === active.id
                );
                if (!existingItem) {
                    const updated = [...droppedElements, newElement] as T[];
                    setDroppedElements(updated);
                    onChange?.(updated);
                    onDrop?.(existingItem!);
                }
            }
            
        } else if (active.id !== over.id) {
            // Reordering Dropped Elements
            setDroppedElements((items) => {
                const oldIndex = items.findIndex(
                    (item) => item.id === active.id
                );
                const newIndex = items.findIndex((item) => item.id === over.id);
                const updated = arrayMove(items, oldIndex, newIndex);
                onChange?.(updated);
                return updated;
            });
        }

        setActiveId(null);
    };

    const remove = (id: UniqueIdentifier) => {
        setDroppedElements((items) => {
            const updated = items.filter((item) => item.id !== id);
            onChange?.(updated);
            return updated;
        });
    };

    const contextValue: NotifyDndContextType<T> = {
        activeId,
        droppedElements,
        remove,
    };

    return (
        <NotifyDndContext.Provider value={contextValue}>
            <DndContext
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                onDragCancel={handleDragCancel}
            >
                {children}
            </DndContext>
        </NotifyDndContext.Provider>
    );
};

export default DndContainter;
