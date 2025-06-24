import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { useAlerts } from "~/providers/alerts";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.patch(`/sender-ids/change-status`, {
        onErrorRedirectUrl: "/admin/sender-ids/overview",
        onSuccessRedirectUrl: "/admin/sender-ids/overview",
        successMessage: "Successfully rejected sender id",
    });
};

export function useRejectSenderId(senderId: number) {
    const { confirm } = useAlerts();
    const submit = useSubmitData();

    const { headingLocation, isBusy } = useNavigationState();

    const currentLocation = `/admin/sender-ids/overview/reject`;
    const isRejecting = currentLocation === headingLocation && isBusy;

    async function handleReject() {
        const confirmed = await confirm({
            cancelText: "Cancel",
            message: `Click continue to confirm rejection of this sender id?`,
            title: "Reject Sender Id",
            type: "danger",
        });

        if (confirmed) {
            submit(
                {
                    sender_id: senderId,
                    status_id: 6,
                },
                {
                    action: `/admin/sender-ids/overview/reject`,
                }
            );
        }
    }

    return { handleReject, isRejecting };
}
