import {
    type ActionFunctionArgs,
    useParams,
    useResolvedPath,
} from "react-router";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { useAlerts } from "~/providers/alerts";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const { chatbotId, documentId } = params;

    if (!documentId) {
        throw new Error("Knowledge ID is required");
    }

    return await apiRequest.remove(`/knowledge/${documentId}`, {
        onErrorRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/documents`,
        onSuccessRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/documents`,
        successMessage: "Successfully deleted training data!",
    });
};

export function useDeleteTrainingData() {
    const { confirm } = useAlerts();
    const { chatbotId } = useParams();
    const submit = useSubmitData();
    const { pathname } = useResolvedPath("");
    const { isBusy, headingLocation } = useNavigationState();

    const isDeletingKnowledge = isBusy && headingLocation === pathname;

    async function handleDelete(knowledgeId: string) {
        const confirmed = await confirm({
            cancelText: "Cancel",
            message: `This training data will be deleted and removed. Do you want to continue?`,
            title: "Deletion",
            type: "danger",
        });

        if (confirmed) {
            await submit(null, {
                action: `/dashboard/ai-chatbot/${chatbotId}/training-data/documents/delete/${knowledgeId}`,
                method: "DELETE",
            });
        }
    }

    return { handleDelete, isDeletingKnowledge };
}
