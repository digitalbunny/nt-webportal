import {
    type ActionFunctionArgs,
    Link,
    type LoaderFunctionArgs,
    type MetaFunction,
    redirect,
    useFetcher,
} from "react-router";
import {
    ApiRequest,
    HttpClientType,
    TokenRequirement,
} from "~/utils/api-request/api-request.server";
import { Fragment, useEffect, useState } from "react";
import useManageVerifyAccountForm, {
    type TypeVerifyAccountForm,
} from "~/routes/auth/verify/manage-verify-account-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { auth } from "~/utils/singletons";
import BasicButton from "~/components/buttons/basic-button";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(
        request,
        HttpClientType.SMS,
        TokenRequirement.NOT_REQUIRED
    );

    return await apiRequest.post("/users/verify", {
        onSuccessRedirectUrl: "/auth/login",
        successMessage: "Successfully verified your account",
    });
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const user = await auth.getUserIdOrNull(request);
    if (user) return redirect("/dashboard");
    return null;
};

export const meta: MetaFunction = () => {
    return [
        { title: "Notify Africa CMS - Verify Account" },
        {
            content: "Notify Africa CMS",
            name: "description",
        },
    ];
};

const VerifyAccount = () => {
    const { handleSubmit, fields } = useManageVerifyAccountForm();
    const submit = useSubmitData();
    const [resendTimer, setResendTimer] = useState(60);
    const { isSubmitting } = useNavigationState();
    const fetcher = useFetcher();

    const onSubmit = (data: TypeVerifyAccountForm) => {
        return submit({ ...data, intent: "verify", phone: Number(data.phone) });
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
            phoneNumber: Number(),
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

    return (
        <div className="mx-auto max-w-md space-y-8 px-8 py-16 lg:py-0 xl:max-w-lg">
            <div className="text-center">
                <h1 className="mb-4 text-center text-xl font-semibold md:text-2xl xl:text-3xl">
                    Verify Account
                </h1>
                <p className="mb-1.5 font-medium">
                    We have sent you a verification code
                </p>
                <p className="text-xs text-gray-500">
                    To verify your account, please enter the 6-digit code sent
                    to your phone number.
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
                    Confirm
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

            <div className="pt-12 text-center text-xs text-gray-600 md:text-sm">
                <div className="center gap-2">
                    <p>{"Have an account?"}</p>
                    <Link
                        to={"/auth/login"}
                        className={"text-secondary-600 underline"}
                    >
                        Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default VerifyAccount;

export const ErrorBoundary = () => {
    return (
        <div>
            <GeneralErrorBoundary
                className={"h-auto w-full rounded-lg bg-gray-50 px-10 py-4"}
            />
        </div>
    );
};
