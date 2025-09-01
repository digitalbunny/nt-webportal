import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { type ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { PaymentPayload } from "~/routes/dashboard/bulk-sms/buy-messages/common";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const response = await apiRequest.post(
        "/payments/sms-credits/confirm-payment",
        {
            onErrorRedirectUrl: "/dashboard/bulk-sms/buy-messages",
            onSuccessRedirectUrl: "/dashboard/bulk-sms",
            successMessage: "Payment made successfully.",
        }
    );
    return response;
};

export function usePaymentRequest() {
    const submit = useSubmitData();

    const { isSubmitting } = useNavigationState();

    async function pay(payload: PaymentPayload) {
        submit(payload, {
            action: "/dashboard/bulk-sms/buy-messages/pay",
            method: "POST",
        });
    }

    return { isProcessing: isSubmitting, pay };
}
