import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { useEffect, useState } from "react";
import { ApiDetailsSchema } from "r3-utils/zod-common";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { type LoaderFunctionArgs } from "react-router";
import { z } from "zod";

interface UseTrainingStatusSSEResult {
    trainingStatus: TrainingStatusType["status"] | null;
    sseError: string | null;
    isLoadingSSE: boolean;
}

export const TrainingStatusSchema = z
    .object({
        knowledge_id: z.string(),
        sitemap_url: z.string().nullable().optional(),
        source_url: z.string(),
        status: z.enum(["FAILED", "PENDING", "SUCCESS"]),
        summary_url: z.string().nullable().optional(),
    })
    .passthrough();

export type TrainingStatusType = z.infer<typeof TrainingStatusSchema>;

export const TrainingStatusDetailsSchema =
    ApiDetailsSchema(TrainingStatusSchema);
export type TrainingStatusDetailsType = z.infer<
    typeof TrainingStatusDetailsSchema
>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const knowledgeId = params.knowledgeId;

    return await apiRequest.get<TrainingStatusDetailsType>(
        `/knowledge/result/${knowledgeId}`,
        TrainingStatusDetailsSchema
    );
};

export const useGetTrainingStatusDetails = (
    options?: FetchOptionsWithoutResource
) => {
    const { ...fetchOptions } = options ?? {};

    const { data, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `app/routes/dashboard/ai-chatbot/new/awaiting-training/resources`,
    });

    return { isLoadingTrainingStatus: isLoading, trainingStatusDetails: data };
};

export const useTrainingStatusSSE = (
    knowledgeId: string | null
): UseTrainingStatusSSEResult => {
    const [trainingStatus, setTrainingStatus] = useState<
        TrainingStatusType["status"] | null
    >(null);
    const [sseError, setSseError] = useState<string | null>(null);
    const [isLoadingSSE, setIsLoadingSSE] = useState(true);

    useEffect(() => {
        if (!knowledgeId) {
            setSseError("Missing knowledge ID. Cannot track training status.");
            setIsLoadingSSE(false);
            return;
        }

        const sseUrl = `https://6adddda3e4e1.ngrok-free.app/v1/knowledge/result/${knowledgeId}/stream`;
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
