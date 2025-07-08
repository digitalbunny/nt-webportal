import React, {
    createContext,
    type ReactNode,
    useContext,
    useState,
} from "react";

interface TrainingProgress {
    status: "idle" | "in-progress" | "complete" | "failed";
    percentage: number;
    message: string;
}

interface ProgressModalContextType {
    isModalOpen: boolean;
    trainingProgress: TrainingProgress;
    openModal: () => void;
    closeModal: () => void;
    updateProgress: (progress: Partial<TrainingProgress>) => void;
}

const ProgressModalContext = createContext<
    ProgressModalContextType | undefined
>(undefined);

export const ProgressModalProvider = ({
    children,
}: {
    children: ReactNode;
}) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [trainingProgress, setTrainingProgress] = useState<TrainingProgress>({
        message: "Waiting to start...",
        percentage: 0,
        status: "idle",
    });

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => {
        setIsModalOpen(false);
        setTrainingProgress({
            message: "Waiting to start...",
            percentage: 0,
            status: "idle",
        }); // Reset on close
    };

    const updateProgress = (progress: Partial<TrainingProgress>) => {
        setTrainingProgress((prev) => ({ ...prev, ...progress }));
    };

    return (
        <ProgressModalContext.Provider
            value={{
                closeModal,
                isModalOpen,
                openModal,
                trainingProgress,
                updateProgress,
            }}
        >
            {children}
        </ProgressModalContext.Provider>
    );
};

export const useProgressModal = () => {
    const context = useContext(ProgressModalContext);
    if (context === undefined) {
        throw new Error(
            "useProgressModal must be used within a ProgressModalProvider"
        );
    }
    return context;
};
