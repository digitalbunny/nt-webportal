import {
    type ActionFunctionArgs,
    Link,
    type MetaFunction,
    useActionData,
    useNavigate,
} from "react-router";
import {
    ApiRequest,
    HttpClientType,
    TokenRequirement,
} from "~/utils/api-request/api-request.server";
import { Fragment, useEffect } from "react";
import useManageForgotPasswordForm, {
    type TypeForgotPasswordForm,
} from "~/routes/auth/forgot-password/check-phone/manage-forgot-password-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import BasicButton from "~/components/buttons/basic-button";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";

interface CheckPhoneResponse {
    message: string;
    status: number;
}

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(
        request,
        HttpClientType.SMS,
        TokenRequirement.NOT_REQUIRED
    );
    return await apiRequest.post("/auth/forgot-password", {
        onErrorRedirectUrl: "/auth/forgot-password/check-phone",
        successMessage: "Successfully sent OTP to your phone number",
    });
};

export const meta: MetaFunction = () => {
    return [
        { title: "Notify Africa CMS - Forgot Password" },
        {
            content: "Reset your password",
            name: "description",
        },
    ];
};

const CheckPhone = () => {
    const { handleSubmit, fields, watch } = useManageForgotPasswordForm();
    const submit = useSubmitData();
    const { isSubmitting } = useNavigationState();
    const actionData = useActionData<CheckPhoneResponse>();
    const navigate = useNavigate();

    const onSubmit = (data: TypeForgotPasswordForm) => {
        return submit({ ...data, phoneNumber: Number(data.phoneNumber) });
    };

    const phoneNumber = watch("phoneNumber");

    useEffect(() => {
        if (actionData?.status == 201)
            navigate("/auth/forgot-password/verify-otp", {
                state: { phoneNumber },
            });
    }, [actionData]);

    return (
        <div className="mx-auto max-w-md space-y-8 px-8 py-16 lg:py-0 xl:max-w-lg">
            <div className="text-center">
                <h1 className="mb-4 text-center text-xl font-semibold md:text-2xl xl:text-3xl">
                    Forgot Password
                </h1>
                <p className="mb-1.5 font-medium">
                    Reset your password with OTP
                </p>
                <p className="text-xs text-gray-500">
                    Enter your registered phone number to receive a verification
                    code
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
                    Send OTP
                </BasicButton>
            </form>

            <div className="space-y-2 pt-12 text-center text-xs text-gray-600 md:text-sm">
                <div className="center gap-2">
                    <p>Remember your password?</p>
                    <Link
                        to={"/auth/login"}
                        className={"text-secondary-600 underline"}
                    >
                        Sign In
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CheckPhone;

export const ErrorBoundary = () => {
    return (
        <GeneralErrorBoundary
            className={"h-auto w-full rounded-lg bg-gray-50 px-10 py-4"}
        />
    );
};
