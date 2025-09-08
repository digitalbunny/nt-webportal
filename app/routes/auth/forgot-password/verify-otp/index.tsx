import {
    type ActionFunctionArgs,
    Link,
    type MetaFunction,
    useActionData,
    useFetcher,
    useNavigate,
} from "react-router";
import {
    ApiRequest,
    HttpClientType,
    TokenRequirement,
} from "~/utils/api-request/api-request.server";
import {
    useLocationState,
    useNavigationState,
    useSubmitData,
} from "r3-utils/hooks";
import useManageVerifyOtpForm, {
    type TypeVerifyOtpForm,
} from "~/routes/auth/forgot-password/verify-otp/manage-verify-otp-form";
import BasicButton from "~/components/buttons/basic-button";

import { Fragment, useEffect, useState } from "react";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";

interface VerifyOTPResponse {
    data: {
        token: string;
    };
    status: number;
}

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(
        request,
        HttpClientType.SMS,
        TokenRequirement.NOT_REQUIRED
    );

    const response = await apiRequest.post("/auth/validate-reset-token", {
        onErrorRedirectUrl: "/auth/forgot-password/verify-otp",
        successMessage: "OTP verified successfully",
    });

    return response;
};

export const meta: MetaFunction = () => {
    return [
        { title: "Notify Africa CMS - Verify OTP" },
        {
            content: "Verify your OTP",
            name: "description",
        },
    ];
};

const VerifyOTP = () => {
    const { handleSubmit, fields } = useManageVerifyOtpForm();
    const submit = useSubmitData();
    const { isSubmitting } = useNavigationState();
    const [resendTimer, setResendTimer] = useState(60);
    const activePhone = useLocationState<{ phoneNumber: string }>();
    const actionData = useActionData<VerifyOTPResponse>();
    const navigate = useNavigate();
    const fetcher = useFetcher();

    const onSubmit = (data: TypeVerifyOtpForm) => {
        return submit({ token: data.token });
    };

    useEffect(() => {
        if (resendTimer > 0) {
            const timer = setTimeout(
                () => setResendTimer(resendTimer - 1),
                1000
            );
            return () => clearTimeout(timer);
        }
    }, [resendTimer]);

    const handleResendOTP = () => {
        const dataToSend = {
            phoneNumber: Number(activePhone?.phoneNumber),
        };

        // Submit using fetcher
        fetcher.submit(dataToSend, {
            action: "/auth/forgot-password/resend-otp",
            encType: "application/json",
            method: "POST",
        });

        // Reset the timer
        setResendTimer(60);
    };

    useEffect(() => {
        if (actionData?.status == 201)
            navigate("/auth/forgot-password/reset-password", {
                state: { token: actionData?.data.token },
            });
    }, [actionData]);

    return (
        <div className="mx-auto max-w-md space-y-8 px-8 py-16 lg:py-0 xl:max-w-lg">
            <div className="text-center">
                <h1 className="mb-4 text-center text-xl font-semibold md:text-2xl xl:text-3xl">
                    Verify OTP
                </h1>
                <p className="mb-1.5 font-medium">Enter verification code</p>
                <p className="text-center text-sm text-gray-500">
                    We have sent a 6-digit code to your phone number
                    <br /> ending with{" "}
                    <span className={"font-bold"}>
                        {activePhone?.phoneNumber?.toString().slice(-3)}
                    </span>
                </p>
            </div>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className={"w-full space-y-8"}
            >
                <div className={"space-y-4"}>
                    {fields.map((field) => (
                        <Fragment key={field.name}>
                            {renderFormField(field)}
                        </Fragment>
                    ))}
                </div>
                <ModalFormError />
                <BasicButton
                    intent="secondary"
                    loading={isSubmitting}
                    className={
                        "bg-secondary-400 border-secondary-400 w-full py-3 text-base font-medium"
                    }
                >
                    Verify OTP
                </BasicButton>
                <div className="text-center">
                    <button
                        type="button"
                        onClick={handleResendOTP}
                        disabled={resendTimer > 0}
                        className={`text-sm ${
                            resendTimer > 0
                                ? "cursor-not-allowed text-gray-400"
                                : "text-secondary-600 cursor-pointer hover:underline"
                        }`}
                    >
                        {resendTimer > 0
                            ? `Resend OTP in ${resendTimer}s`
                            : "Resend OTP"}
                    </button>
                </div>
            </form>

            <div className="space-y-2 pt-12 text-center text-xs text-gray-600 md:text-sm">
                <div className="center gap-2">
                    <p>Need to change phone number?</p>
                    <Link
                        to={"/auth/login"}
                        className={"text-secondary-600 underline"}
                    >
                        Go Back
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default VerifyOTP;

export const ErrorBoundary = () => {
    return (
        <div>
            <GeneralErrorBoundary
                className={"h-auto w-full rounded-lg bg-gray-50 px-10 py-4"}
            />
        </div>
    );
};
