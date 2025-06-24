import { createContext, type Dispatch, useContext } from "react";

/**
 * Context for sharing dialog state and actions
 */
export const DialogContext = createContext<{
    onClose: Dispatch<boolean>;
    open: boolean;
} | null>(null);

/*
 * Hook to access dialog context values
 * @throws Error if used outside DialogContext provider
 * @returns Dialog context containing onClose callback and open state
 */

export const useDialogContext = () => {
    const context = useContext(DialogContext);
    if (!context)
        throw new Error(
            "useDialogContext hooks should be used inside of DialogContext provider "
        );
    return context;
};
