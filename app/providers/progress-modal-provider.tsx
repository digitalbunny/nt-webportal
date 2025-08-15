import {
    createContext,
    type Dispatch,
    type FC,
    type ReactNode,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import { lStorageKeys, useLocalStorageState } from "~/utils/local-storage";
import { CHATBOT_STATUS } from "~/constants";
import { trainingMessages } from "~/routes/dashboard/ai-chatbot/new/awaiting-training/training-messages";
import { useTrainingStatusSSE } from "~/routes/dashboard/ai-chatbot/new/awaiting-training/resources";

interface TrainingProgressStatusContextType {
    currentMessageIndex: number;
    knowledgeId: string | null;
    setKnowledgeId: Dispatch<string | null>;
    setTrainingProgress: Dispatch<number | undefined>;
    showSuccess: boolean;
    trainingProgress?: number;
    trainingStatus: number | null;
}

export interface TrainingProgressStatusContextProps {
    children: ReactNode;
    apiBaseUrl: string;
}

const TrainingProgressStatusContext =
    createContext<TrainingProgressStatusContextType | null>(null);

export const useTrainingProgressStatusContext = () => {
    const context = useContext(TrainingProgressStatusContext);
    if (!context) {
        throw new Error(
            "useTrainingProgressStatusContext must be used within a TrainingProgressStatusProvider"
        );
    }
    return context;
};

const SUCCESS_SOUND = "/audio.mp3";

const TrainingProgressStatusProvider: FC<
    TrainingProgressStatusContextProps
> = ({ children, apiBaseUrl }) => {
    const [knowledgeId, setKnowledgeId] = useLocalStorageState<string | null>(
        lStorageKeys.KNOWLEDGE_ID,
        null
    );

    const [trainingProgress, setTrainingProgress] = useLocalStorageState<
        number | undefined
    >(lStorageKeys.TRAINING_PROGRESS, undefined);

    const { trainingStatus } = useTrainingStatusSSE(knowledgeId, apiBaseUrl);

    const audioRef = useRef<HTMLAudioElement | null>(null);

    const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        if (!knowledgeId) {
            setTrainingProgress(undefined);
            setShowSuccess(false);
            return;
        }

        setTrainingProgress(trainingStatus || undefined);
        console.log(["Current training status --->", trainingStatus]);
        console.log(["Current training progress --->", trainingProgress]);

        if (trainingProgress === CHATBOT_STATUS.SUCCESS) {
            setShowSuccess(true);
            audioRef.current = new Audio(SUCCESS_SOUND);
            audioRef.current.volume = 0.5;

            audioRef.current.play().catch((error) => {
                console.error("Audio playback failed:", error);
            });
        } else if (trainingStatus === CHATBOT_STATUS.FAILED) {
            setShowSuccess(false);
        }

        let messageInterval: NodeJS.Timeout | undefined;
        if (
            trainingStatus !== CHATBOT_STATUS.SUCCESS &&
            trainingStatus !== CHATBOT_STATUS.FAILED
        ) {
            messageInterval = setInterval(() => {
                setCurrentMessageIndex(
                    (prevIndex) => (prevIndex + 1) % trainingMessages.length
                );
            }, 3000);
        }

        if (trainingStatus == CHATBOT_STATUS.SUCCESS && knowledgeId) {
            setKnowledgeId(null);
        }

        return () => {
            if (messageInterval) {
                clearInterval(messageInterval);
            }
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, [trainingStatus, knowledgeId, setTrainingProgress]);

    const value = useMemo<TrainingProgressStatusContextType>(
        () => ({
            currentMessageIndex,
            knowledgeId,
            setKnowledgeId,
            setTrainingProgress,
            showSuccess,
            trainingProgress,
            trainingStatus,
        }),
        [
            currentMessageIndex,
            knowledgeId,
            setKnowledgeId,
            setTrainingProgress,
            showSuccess,
            trainingProgress,
            trainingStatus,
        ]
    );

    return (
        <TrainingProgressStatusContext.Provider value={value}>
            {children}
        </TrainingProgressStatusContext.Provider>
    );
};

export default TrainingProgressStatusProvider;
