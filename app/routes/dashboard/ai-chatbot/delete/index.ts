import { type ActionFunctionArgs, useResolvedPath } from "react-router";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { useAlerts } from "~/providers/alerts";

export const action = async ({ request }: ActionFunctionArgs) => {
    const clonedRequest = request.clone();
    const formData = await clonedRequest.formData();
    const chatbotId = formData.get("chatbotId") as string;
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);

    return await apiRequest.remove(`/user/${chatbotId}`, {
        onErrorRedirectUrl: "/dashboard/ai-chatbot",
        onSuccessRedirectUrl: "/dashboard/ai-chatbot",
        successMessage: "Successfully deleted the chatbot!",
    });
};

export function useDeleteChatbot() {
    const { confirm } = useAlerts();
    const submit = useSubmitData();
    const { pathname } = useResolvedPath("");
    const { isBusy, headingLocation } = useNavigationState();

    const isDeletingChatbot = isBusy && headingLocation === pathname;

    async function handleDelete(chatbotId: string) {
        const confirmed = await confirm({
            cancelText: "Cancel",
            message: `This chatbot and all its data will be deleted. Do you want to continue?`,
            okayText: "Delete Chatbot",
            title: "Delete Chatbot",
            type: "danger",
        });

        if (confirmed) {
            await submit(
                {
                    chatbotId: chatbotId,
                },
                {
                    action: `/dashboard/ai-chatbot/delete`,
                    encType: "multipart/form-data",
                    method: "DELETE",
                }
            );
        }
    }

    return { handleDelete, isDeletingChatbot };
}
