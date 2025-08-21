import { type ActionFunctionArgs, useParams } from "react-router";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { useAlerts } from "~/providers/alerts";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const senderId = params.senderId;

    return await apiRequest.put(`/sms/sender-ids/approve/${senderId}`, {
        onErrorRedirectUrl: "/admin/sender-ids/overview",
        onSuccessRedirectUrl: "/admin/sender-ids/overview",
        successMessage: "Successfully approved sender id",
    });
};

export function useApproveSenderId() {
    const { confirm } = useAlerts();
    const submit = useSubmitData();
    const { senderId } = useParams();

    const { headingLocation, isBusy } = useNavigationState();

    const currentLocation = `/admin/sender-ids/overview/${senderId}/approve`;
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
                    id: senderId,
                },
                {
                    action: `/admin/sender-ids/overview/${senderId}/approve`,
                }
            );
        }
    };

    return { handleApprove, isApproving };
}
