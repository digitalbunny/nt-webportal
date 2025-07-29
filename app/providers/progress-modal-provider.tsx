import {
    createContext,
    type Dispatch,
    type FC,
    type ReactNode,
    useContext,
} from "react";
import { lStorageKeys, useLocalStorageState } from "~/utils/local-storage";
import type { AwaitingTrainingStatusType } from "~/routes/dashboard/ai-chatbot/new/awaiting-training/resources";

export type trainingProgressStatus =
    | AwaitingTrainingStatusType["status"]
    | null;

interface TrainingProgressStatusContextType {
    trainingProgress?: trainingProgressStatus;
    setTrainingProgress: Dispatch<trainingProgressStatus | undefined>;
}

export interface TrainingProgressStatusContextProps {
    children: ReactNode;
}

const TrainingProgressStatusContext =
    createContext<TrainingProgressStatusContextType | null>(null);

export const useTrainingProgressStatusContext = () => {
    const context = useContext(TrainingProgressStatusContext);
    if (!context)
        throw new Error(
            "useTrainingProgressStatus should be used inside TrainingProgressStatusProvider "
        );
    return context;
};

/**
 *  Retrieves the current organization's currency label from the authenticated user.
 *
 *  @return  The current organization's currency.
 */

const TrainingProgressStatusProvider: FC<
    TrainingProgressStatusContextProps
> = ({ children }) => {
    const [trainingProgress, setTrainingProgress] = useLocalStorageState<
        trainingProgressStatus | undefined
    >(lStorageKeys.TRAINING_PROGRESS, undefined);

    const value: TrainingProgressStatusContextType = {
        setTrainingProgress,
        trainingProgress,
    };

    return (
        <TrainingProgressStatusContext.Provider value={value}>
            {children}
        </TrainingProgressStatusContext.Provider>
    );
};

export default TrainingProgressStatusProvider;
