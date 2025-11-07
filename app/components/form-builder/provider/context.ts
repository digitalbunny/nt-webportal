import { createContext, useContext } from "react";
import type { Element, FormElementOption } from "~/components/form-builder/types";

export type BuilderContextType = {
    createElement: (value: FormElementOption) => void
    elementList: Element[]
    removeByIndex: (index: number) => void
    removeById: (id: string) => void
    updateProperties: (elementId: string, json: Record<string, unknown>) => void
}

export const BuilderContext = createContext<BuilderContextType | undefined>(undefined);


export const useFormBuilder = () => {
    const context = useContext(BuilderContext);
    if (!context) {
        throw new Error("useFormBuilder must be used within a FormBuilderProvider");
    }
    return context;
};

