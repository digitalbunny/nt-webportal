import { createContext, useContext } from "react";
import type {
    DraggableElement,
    NotifyDndContextType,
} from "~/components/drag-and-drop/types";

export const NotifyDndContext =
    createContext<NotifyDndContextType<DraggableElement> | null>(null);

export function useNotifyDnd<T extends DraggableElement>() {
    const context = useContext(
        NotifyDndContext
    ) as NotifyDndContextType<T> | null;

    if (!context) {
        throw new Error("DropZone must be used within DnDSystem");
    }

    return context;
}
