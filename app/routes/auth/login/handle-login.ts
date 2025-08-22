import {
    ApiRequest,
    HttpClientType,
    TokenRequirement,
} from "~/utils/api-request/api-request.server";
import { AuthUserSchema, type AuthUserType } from "~/api/auth/schemas";
import { auth } from "~/utils/singletons";
import type { LoginFormType } from "~/routes/auth/login/manage-login-form";
import { parseSearchParams } from "r3-utils/utils";
import { validateApiResponse } from "~/utils/api-request/data-validator.server";

type LoginResponse = {
    success: boolean;
    message: string;
    data: AuthUserType;
};

export const handleLogin = async (request: Request) => {
    const apiRequest = await ApiRequest.init(
        request,
        HttpClientType.SMS,
        TokenRequirement.NOT_REQUIRED
    );

    const response = await apiRequest.post<LoginFormType, LoginResponse>(
        "/create-token"
    );

    if (response.success) {
        const validatedResponse = validateApiResponse<AuthUserType>(
            response.data,
            AuthUserSchema
        );

        const { redirectTo = "/dashboard" } = parseSearchParams<{
            redirectTo?: string;
        }>(request.url);

        return auth.loginAndRedirect(
            {
                ...validatedResponse.user,
                // @ts-expect-error  handles types difference between r3 auth user and backend auth user
                token: response.data.token,
            },
            redirectTo
        );
    }
    return response;
};
