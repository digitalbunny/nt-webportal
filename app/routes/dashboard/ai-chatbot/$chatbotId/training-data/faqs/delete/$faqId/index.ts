import { type ActionFunctionArgs, useParams } from "react-router";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { useAlerts } from "~/providers/alerts";
import { useSubmitData } from "r3-utils/hooks";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const { chatbotId, faqId } = params;

    if (!faqId) {
        throw new Error("FAQ is required");
    }

    return await apiRequest.remove(`/faqs/${chatbotId}/${faqId}`, {
        onErrorRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/faqs`,
        onSuccessRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/faqs`,
        successMessage: "Successfully deleted FAQ!",
    });
};

export function useDeleteFAQ() {
    const { confirm } = useAlerts();
    const { chatbotId } = useParams();
    const submit = useSubmitData();

    async function handleDelete(faqId: string) {
        const confirmed = await confirm({
            cancelText: "Cancel",
            message: `This FAQ will be deleted and removed. Do you want to continue?`,
            title: "Deletion",
            type: "danger",
        });

        if (confirmed) {
            await submit(null, {
                action: `/dashboard/ai-chatbot/${chatbotId}/training-data/faqs/delete/${faqId}`,
                method: "DELETE",
            });
        }
    }

    return { handleDelete };
}
