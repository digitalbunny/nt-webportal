import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { useSubmitData } from "r3-utils/hooks";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.post(`/smses/file/disapprove`, {
        onErrorRedirectUrl: "/dashboard/bulk-sms/home",
        onSuccessRedirectUrl: "/dashboard/bulk-sms/home",
        successMessage: "Successfully cancel quick send",
    });
};

export function useDisapproveQuickSend() {
    const submit = useSubmitData();

    async function disapprove(messageIds: number[]) {
        submit(
            {
                smsesIds: messageIds,
            },
            {
                action: `/dashboard/bulk-sms/home/quick-send/disapprove`,
                method: "POST",
            }
        );
    }

    return { disapprove };
}
