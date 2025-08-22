import { useEffect, useState } from "react";
import { ApiDetailsSchema } from "r3-utils/zod-common";
import { z } from "zod";

// Schema for training status
export const TrainingStatusSSESchema = z.coerce.number({
    message: "training status must be a number",
});

// Schema for SSE data
export const AwaitingTrainingStatusSchema = z
    .object({
        knowledge_id: z.string(),
        sitemap_url: z.string().nullable().optional(),
        source_url: z.string(),
        status: TrainingStatusSSESchema,
        summary_url: z.string().nullable().optional(),
    })
    .passthrough();

export type AwaitingTrainingStatusType = z.infer<
    typeof AwaitingTrainingStatusSchema
>;

export const AwaitingTrainingStatusDetailsSchema = ApiDetailsSchema(
    AwaitingTrainingStatusSchema
);
export type AwaitingTrainingStatusDetailsType = z.infer<
    typeof AwaitingTrainingStatusDetailsSchema
>;

interface UseTrainingStatusSSEResult {
    trainingStatus: number | null;
    sseError: string | null;
    isLoadingSSE: boolean;
}

/**
 * Hook to listen for training status updates via Server-Sent Events (SSE).
 * @param knowledgeId - The ID of the knowledge item to track, or null if not available.
 * @param apiBaseUrl - The base URL for the API.
 * @returns An object containing the training status, SSE error, and loading state.
 */
export const useTrainingStatusSSE = (
    knowledgeId: string | null,
    apiBaseUrl: string
): UseTrainingStatusSSEResult => {
    const [trainingStatus, setTrainingStatus] = useState<number | null>(null);
    const [sseError, setSseError] = useState<string | null>(null);
    const [isLoadingSSE, setIsLoadingSSE] = useState<boolean>(true);

    useEffect(() => {
        if (!knowledgeId) {
            setSseError("Missing knowledge ID. Cannot track training status.");
            setIsLoadingSSE(false);
            setTrainingStatus(null);
            return;
        }

        const sseUrl = `${apiBaseUrl}/knowledge/result/${knowledgeId}/stream`;
        let eventSource: EventSource | null = null;
        let reconnectAttempts = 0;
        const maxReconnectAttempts = 5;
        const reconnectDelay = 3000; // 3 seconds

        const connect = () => {
            eventSource = new EventSource(sseUrl);

            eventSource.onopen = () => {
                console.log(`SSE connected for knowledgeId: ${knowledgeId}`);
                setSseError(null);
                setIsLoadingSSE(false);
                reconnectAttempts = 0; // Reset reconnect attempts on successful connection
            };

            eventSource.onmessage = (event) => {
                try {
                    // Skip non-JSON messages (e.g., heartbeats)
                    if (
                        !event.data.trim().startsWith("{") ||
                        !event.data.trim().endsWith("}")
                    ) {
                        console.log(
                            `Non-JSON SSE message received: ${event.data}`
                        );
                        return;
                    }

                    const parsedData = JSON.parse(event.data);
                    const validationResult =
                        AwaitingTrainingStatusSchema.safeParse(parsedData);

                    if (validationResult.success) {
                        console.log(
                            `Valid SSE data received for knowledgeId: ${knowledgeId}`,
                            {
                                status: validationResult.data.status,
                            }
                        );
                        setTrainingStatus(validationResult.data.status);
                        setSseError(null);
                    } else {
                        console.error(
                            "Invalid SSE data:",
                            validationResult.error
                        );
                        setSseError(
                            "Received invalid data from server. Check logs for details."
                        );
                    }
                } catch (error) {
                    console.error(
                        `Error parsing SSE data for knowledgeId: ${knowledgeId}`,
                        error
                    );
                    setSseError(
                        "Failed to parse SSE data. Data might be malformed."
                    );
                }
            };

            eventSource.onerror = () => {
                console.error(`SSE error for knowledgeId: ${knowledgeId}`);
                setSseError("SSE connection error. Attempting to reconnect...");
                setIsLoadingSSE(true);

                if (reconnectAttempts < maxReconnectAttempts) {
                    reconnectAttempts++;
                    console.log(
                        `Reconnect attempt ${reconnectAttempts}/${maxReconnectAttempts}`
                    );
                    setTimeout(connect, reconnectDelay);
                } else {
                    console.error(
                        "Max reconnect attempts reached. Closing SSE connection."
                    );
                    setSseError(
                        "Failed to reconnect to SSE after multiple attempts."
                    );
                    setIsLoadingSSE(false);
                    eventSource?.close();
                }
            };
        };

        connect();

        return () => {
            if (eventSource) {
                console.log(
                    `Closing SSE connection for knowledgeId: ${knowledgeId}`
                );
                eventSource.close();
            }
        };
    }, [knowledgeId, apiBaseUrl]);

    return { isLoadingSSE, sseError, trainingStatus };
};
