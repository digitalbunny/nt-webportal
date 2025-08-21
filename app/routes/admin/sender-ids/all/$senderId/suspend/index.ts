import { type ActionFunctionArgs, useParams } from "react-router";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { useAlerts } from "~/providers/alerts";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const senderId = params.senderId;

    return await apiRequest.put(`/sms/sender-ids/suspend/${senderId}`, {
        onErrorRedirectUrl: `/admin/sender-ids/all/${senderId}`,
        onSuccessRedirectUrl: `/admin/sender-ids/all/${senderId}`,
        successMessage: "Successfully suspended sender id",
    });
};

export function useSuspendSenderId() {
    const { confirm } = useAlerts();
    const submit = useSubmitData();
    const { senderId } = useParams();

    const { headingLocation, isBusy } = useNavigationState();

    const currentLocation = `/admin/sender-ids/all/${senderId}/suspend`;
    const isSuspending = currentLocation === headingLocation && isBusy;

    const handleSuspend = async () => {
        const confirmed = await confirm({
            cancelText: "Cancel",
            message: `Click continue to confirm suspension of this sender id?`,
            title: "Suspend Sender Id",
            type: "danger",
        });

        if (confirmed) {
            submit(
                {
                    id: senderId,
                },
                {
                    action: `/admin/sender-ids/all/${senderId}/suspend`,
                }
            );
        }
    };

    return { handleSuspend, isSuspending };
}
