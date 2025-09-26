import { type ActionFunctionArgs, useParams } from "react-router";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { useAlerts } from "~/providers/alerts";
import { useSubmitData } from "r3-utils/hooks";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const { chatbotId, linkId } = params;

    if (!linkId) {
        throw new Error("Knowledge ID is required");
    }

    return await apiRequest.remove(`/knowledge/${linkId}`, {
        onErrorRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/links`,
        onSuccessRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/links`,
        successMessage: "Successfully deleted training data!",
    });
};

export function useDeleteTrainingData() {
    const { confirm } = useAlerts();
    const { chatbotId } = useParams();
    const submit = useSubmitData();

    async function handleDelete(knowledgeId: string) {
        const confirmed = await confirm({
            cancelText: "Cancel",
            message: `This training data will be deleted and removed. Do you want to continue?`,
            title: "Deletion",
            type: "danger",
        });
        if (confirmed) {
            await submit(null, {
                action: `/dashboard/ai-chatbot/${chatbotId}/training-data/links/delete/${knowledgeId}`,
                method: "DELETE",
            });
        }
    }

    return { handleDelete };
}
