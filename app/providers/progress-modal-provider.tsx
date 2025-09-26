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
    playSound: (audio: string) => void;
    setKnowledgeId: Dispatch<string | null>;
    setTrainingProgress: Dispatch<number | undefined>;
    showSuccess: boolean;
    trainingProgress?: number;
    trainingStatus: number | null;
}

export interface TrainingProgressStatusContextProps {
    children: ReactNode;
    aiApiBaseUrl: string;
    smsApiBaseUrl: string;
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
const MESSAGE_INTERVAL = 3000;

const TrainingProgressStatusProvider: FC<
    TrainingProgressStatusContextProps
> = ({ children, aiApiBaseUrl }) => {
    const [knowledgeId, setKnowledgeId] = useLocalStorageState<string | null>(
        lStorageKeys.KNOWLEDGE_ID,
        null
    );

    const [trainingProgress, setTrainingProgress] = useLocalStorageState<
        number | undefined
    >(lStorageKeys.TRAINING_PROGRESS, undefined);

    const { trainingStatus, sseError } = useTrainingStatusSSE(
        knowledgeId,
        aiApiBaseUrl
    );

    const audioRef = useRef<HTMLAudioElement | null>(null);
    const messageIntervalRef = useRef<NodeJS.Timeout | null>(null);

    const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
    const [showSuccess, setShowSuccess] = useState(false);

    const playSound = (soundFile: string) => {
        if (!audioRef.current) return;

        const audio = new Audio(soundFile);
        audio.volume = 0.5;
        audio.currentTime = 0;

        const playPromise = audio.play();

        if (playPromise !== undefined) {
            playPromise.catch((error) => {
                console.log("Audio play was prevented:", error);
                audio.muted = true;
                audio
                    .play()
                    .then(() => {
                        audio.muted = false;
                    })
                    .catch((e) => console.log("Fallback failed:", e));
            });
        }
    };

    useEffect(() => {
        if (!knowledgeId) {
            setTrainingProgress(undefined);
            setShowSuccess(false);
            return;
        }
        setTrainingProgress(trainingStatus || undefined);

        if (trainingStatus === CHATBOT_STATUS.SUCCESS) {
            setShowSuccess(true);
            playSound(SUCCESS_SOUND);
            setTimeout(() => setKnowledgeId(null), 5000);
        } else if (trainingStatus === CHATBOT_STATUS.FAILED) {
            setShowSuccess(false);
            setTrainingProgress(trainingStatus || CHATBOT_STATUS.FAILED);
            setTimeout(() => setKnowledgeId(null), 5000);
        }

        if (trainingStatus === CHATBOT_STATUS.PENDING && !sseError) {
            if (!messageIntervalRef.current) {
                messageIntervalRef.current = setInterval(() => {
                    setCurrentMessageIndex(
                        (prevIndex) => (prevIndex + 1) % trainingMessages.length
                    );
                }, MESSAGE_INTERVAL);
            }
        } else if (messageIntervalRef.current) {
            clearInterval(messageIntervalRef.current);
            messageIntervalRef.current = null;
        }

        return () => {
            if (messageIntervalRef.current) {
                clearInterval(messageIntervalRef.current);
                messageIntervalRef.current = null;
            }
        };
    }, [trainingStatus]);

    useEffect(() => {
        audioRef.current = new Audio();

        const preloadAudio = (src: string) => {
            const audio = new Audio(src);
            audio.preload = "auto";
        };

        preloadAudio(SUCCESS_SOUND);

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    useEffect(() => {
        if (sseError) {
            console.log(["!!!!!!"], sseError);
            if (sseError == "Knowledge not found") {
                setKnowledgeId(null);
            }
        }
    }, []);

    const value = useMemo<TrainingProgressStatusContextType>(
        () => ({
            currentMessageIndex,
            knowledgeId,
            playSound,
            setKnowledgeId,
            setTrainingProgress,
            showSuccess,
            trainingProgress,
            trainingStatus,
        }),
        [
            currentMessageIndex,
            knowledgeId,
            playSound,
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
