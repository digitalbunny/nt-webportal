import type {
    ChatbotColorsThemesType,
    ChatbotStyleType,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/styling/resources";
import type {
    ConversationMessageListType,
    ConversationMessageType,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/resources";
import {
    createContext,
    type Dispatch,
    type FC,
    type ReactNode,
    type SetStateAction,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import { useNavigationState } from "r3-utils/hooks";

interface PreviewContextType {
    addedMessage?: ConversationMessageType;
    messageList?: ConversationMessageListType;
    customThemes: ChatbotColorsThemesType;
    chatbotCustomization?: ChatbotStyleType;
    session?: string;
    setSession: Dispatch<SetStateAction<string | undefined>>;
    isSubmitting?: boolean;
    playSound: (audio: string) => void;
    setAddedMessage: Dispatch<
        SetStateAction<ConversationMessageType | undefined>
    >;
    setIsLoading: Dispatch<SetStateAction<boolean>>;
}

export interface PreviewContextProps {
    children: ReactNode;
    chatbotCustomization?: ChatbotStyleType;
}

const PreviewContext = createContext<PreviewContextType | null>(null);

export const usePreviewContext = () => {
    const context = useContext(PreviewContext);
    if (!context)
        throw new Error("usePreview should be used inside PreviewProvider ");
    return context;
};

/**
 *  Retrieves the current organization's currency label from the authenticated user.
 *
 *  @return  The current organization's currency.
 */

const PreviewProvider: FC<PreviewContextProps> = ({
    children,
    chatbotCustomization,
}) => {
    const [isLoading, setIsLoading] = useState(false);
    const [session, setSession] = useState<string | undefined>();
    const [addedMessage, setAddedMessage] = useState<
        ConversationMessageType | undefined
    >();

    const { isBusy, requestMethod } = useNavigationState();
    const prevIsSubmittingRef = useRef(false);

    const isSubmitting = (isBusy && requestMethod === "POST") || isLoading;

    const customThemes = {
        botMessageBackground:
            chatbotCustomization?.coloursThemes?.botMessageBackground ||
            "#e1e9ec",
        brandColor:
            chatbotCustomization?.coloursThemes?.brandColor || "#1ccb2a",
        userMessageBackground:
            chatbotCustomization?.coloursThemes?.userMessageBackground ||
            "#dbfddd",
    };

    /** ---- SOUND HANDLING ---- */
    const playSound = (soundFile: string) => {
        const audio = new Audio(soundFile);
        audio.volume = 0.5;
        audio.currentTime = 0;
        audio.play().catch((error) => {
            console.warn("Audio play prevented:", error);
            audio.muted = true;
            audio
                .play()
                .then(() => {
                    audio.muted = false;
                })
                .catch((e) => console.error("Fallback audio failed:", e));
        });
    };

    useEffect(() => {
        const wasSubmitting = prevIsSubmittingRef.current;
        const isNowNotSubmitting = !isSubmitting && wasSubmitting;

        if (isNowNotSubmitting && addedMessage) {
            playSound("/receive.mp3");
            setAddedMessage(undefined);
        }

        prevIsSubmittingRef.current = isSubmitting;
    }, [isSubmitting, addedMessage]);

    useEffect(() => {
        ["/send.mp3", "/receive.mp3"].forEach((src) => {
            const audio = new Audio(src);
            audio.preload = "auto";
        });
    }, []);

    const value = useMemo(
        () => ({
            addedMessage,
            chatbotCustomization,
            customThemes,
            isSubmitting,
            playSound,
            session,
            setAddedMessage,
            setIsLoading,
            setSession,
        }),
        [
            addedMessage,
            chatbotCustomization,
            customThemes,
            isSubmitting,
            session,
        ]
    );

    return (
        <PreviewContext.Provider value={value}>
            {children}
        </PreviewContext.Provider>
    );
};

export default PreviewProvider;
