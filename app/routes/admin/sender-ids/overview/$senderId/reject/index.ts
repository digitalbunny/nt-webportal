import { type ActionFunctionArgs, useParams } from "react-router";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { useAlerts } from "~/providers/alerts";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const senderId = params.senderId;

    return await apiRequest.put(`/sms/sender-ids/reject/${senderId}`, {
        onErrorRedirectUrl: "/admin/sender-ids/overview",
        onSuccessRedirectUrl: "/admin/sender-ids/overview",
        successMessage: "Successfully rejected sender id",
    });
};

export function useRejectSenderId() {
    const { confirm } = useAlerts();
    const submit = useSubmitData();
    const { senderId } = useParams();

    const { headingLocation, isBusy } = useNavigationState();

    const currentLocation = `/admin/sender-ids/overview/${senderId}/reject`;
    const isRejecting = currentLocation === headingLocation && isBusy;

    const handleReject = async () => {
        const confirmed = await confirm({
            cancelText: "Cancel",
            message: `Click continue to confirm rejection of this sender id?`,
            title: "Reject Sender Id",
            type: "danger",
        });

        if (confirmed) {
            submit(
                {
                    id: senderId,
                },
                {
                    action: `/admin/sender-ids/overview/${senderId}/reject`,
                }
            );
        }
    };

    return { handleReject, isRejecting };
}
