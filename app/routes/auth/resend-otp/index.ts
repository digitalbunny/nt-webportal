import {
    ApiRequest,
    HttpClientType,
    TokenRequirement,
} from "~/utils/api-request/api-request.server";
import type { ActionFunctionArgs } from "react-router";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(
        request,
        HttpClientType.SMS,
        TokenRequirement.NOT_REQUIRED
    );
    return await apiRequest.post("/auth/forgot-password", {
        onErrorRedirectUrl: "/auth/forgot-password/verify-otp",
        successMessage: "Successfully resent OTP to your phone number",
    });
};
