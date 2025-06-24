import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { type ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { useAlerts } from "~/providers/alerts";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.patch(`/sender-ids/change-status`, {
        onErrorRedirectUrl: "/admin/sender-ids/overview",
        onSuccessRedirectUrl: "/admin/sender-ids/overview",
        successMessage: "Successfully approved sender id",
    });
};

export function useApproveSenderId(senderId: number) {
    const { confirm } = useAlerts();
    const submit = useSubmitData();

    const { headingLocation, isBusy } = useNavigationState();

    const currentLocation = `/admin/sender-ids/overview/approve`;
    const isApproving = currentLocation === headingLocation && isBusy;

    const handleApprove = async () => {
        const confirmed = await confirm({
            cancelText: "Cancel",
            message: `Continuing with this process, signifies 
            you have verified this sender id ans it's related information?`,
            title: "Approve Sender Id",
            type: "info",
        });

        if (confirmed) {
            submit(
                {
                    sender_id: senderId,
                    status_id: 3,
                },
                {
                    action: `/admin/sender-ids/overview/approve`,
                }
            );
        }
    };

    return { handleApprove, isApproving };
}
