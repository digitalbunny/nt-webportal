import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { useSubmitData } from "r3-utils/hooks";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.patch(`/smses/file/approve`, {
        onErrorRedirectUrl: "/dashboard/bulk-sms/home",
        onSuccessRedirectUrl: "/dashboard/bulk-sms/home",
        successMessage: "Successfully approved successfully",
    });
};

export function useApproveQuickSend() {
    const submit = useSubmitData();

    async function approve(messageIds: number[]) {
        submit(
            {
                schedule: "none",
                smsesIds: messageIds,
            },
            {
                action: `/dashboard/bulk-sms/home/quick-send/approve`,
                method: "PATCH",
            }
        );
    }

    return { approve };
}
