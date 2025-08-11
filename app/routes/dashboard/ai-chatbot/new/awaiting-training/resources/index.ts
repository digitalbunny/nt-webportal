import { useEffect, useState } from "react";
import { ApiDetailsSchema } from "r3-utils/zod-common";
import { CHATBOT_STATUS } from "~/constants";
import type { EnumLabelValueMap } from "~/types";
import { z } from "zod";

interface UseTrainingStatusSSEResult {
    trainingStatus: AwaitingTrainingStatusType["status"] | null;
    sseError: string | null;
    isLoadingSSE: boolean;
}

const trainingStatusSSEMap: EnumLabelValueMap = {
    [CHATBOT_STATUS.SUCCESS]: {
        badgeType: "success",
        label: "Success",
        value: CHATBOT_STATUS.SUCCESS,
    },
    [CHATBOT_STATUS.FAILED]: {
        badgeType: "danger",
        label: "Failed",
        value: CHATBOT_STATUS.FAILED,
    },
    [CHATBOT_STATUS.PENDING]: {
        badgeType: "warning",
        label: "Pending",
        value: CHATBOT_STATUS.PENDING,
    },
    [CHATBOT_STATUS.STARTED]: {
        badgeType: "info",
        label: "Started",
        value: CHATBOT_STATUS.STARTED,
    },
};

export const TrainingStatusSSESchema = z.coerce
    .number({ message: "training status must be a number" })
    .transform((status) => trainingStatusSSEMap[status]);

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

export const useTrainingStatusSSE = (
    knowledgeId: string | null,
    apiBaseUrl: string
): UseTrainingStatusSSEResult => {
    const [trainingStatus, setTrainingStatus] = useState<
        AwaitingTrainingStatusType["status"] | null
    >(null);
    const [sseError, setSseError] = useState<string | null>(null);
    const [isLoadingSSE, setIsLoadingSSE] = useState(true);

    const sseUrl = `${apiBaseUrl}/knowledge/result/${knowledgeId}/stream`;

    useEffect(() => {
        if (!knowledgeId) {
            setSseError("Missing knowledge ID. Cannot track training status.");
            setIsLoadingSSE(false);
            return;
        }
        const eventSource = new EventSource(sseUrl);

        eventSource.onopen = () => {
            setSseError(null);
            setIsLoadingSSE(false);
        };

        eventSource.onmessage = (event) => {
            try {
                if (
                    event.data.trim().startsWith("{") &&
                    event.data.trim().endsWith("}")
                ) {
                    console.log("started checking for training status");
                    const parsedData = JSON.parse(event.data);
                    if (parsedData && typeof parsedData.status === "string") {
                        setTrainingStatus(parsedData.status);
                        setSseError(null);
                    } else {
                        setSseError(
                            "Received malformed JSON event from server."
                        );
                    }
                } else {
                    if (event.data.includes("Connection")) {
                        setSseError(null);
                    } else {
                        setSseError(
                            "Received unexpected non-JSON data from server."
                        );
                    }
                }
            } catch (e) {
                console.error(e);
                setSseError(
                    "Failed to parse training status update from server. Data might be malformed."
                );
            } finally {
                setIsLoadingSSE(false);
            }
        };

        eventSource.onerror = () => {
            eventSource.close();
            setSseError("SSE connection error. See console for details.");
            setIsLoadingSSE(false);
        };

        return () => {
            eventSource.close();
        };
    }, [knowledgeId]);

    return { isLoadingSSE, sseError, trainingStatus };
};
