import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { type ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { PaymentPayload } from "~/routes/dashboard/bulk-sms/home/buy-messages/common";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const response = await apiRequest.post("/payments/pay-it/buy-sms-credits");
    return response;
};

export function usePaymentRequest() {
    const submit = useSubmitData();

    const { isSubmitting } = useNavigationState();

    async function pay(payload: PaymentPayload) {
        submit(payload, {
            action: "/dashboard/home/buy-messages/pay",
            method: "POST",
        });
    }

    return { isProcessing: isSubmitting, pay };
}
