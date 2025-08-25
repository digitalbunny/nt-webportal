import {
    type ActionFunctionArgs,
    Link,
    type LoaderFunctionArgs,
    type MetaFunction,
    redirect,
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
import useManageResetPasswordForm, {
    type TypeResetPasswordForm,
} from "~/routes/auth/forgot-password/reset-password/manage-reset-password-form";
import { auth } from "~/utils/singletons";
import BasicButton from "~/components/buttons/basic-button";
import { Fragment } from "react";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(
        request,
        HttpClientType.SMS,
        TokenRequirement.NOT_REQUIRED
    );

    const response = await apiRequest.post("/auth/complete-reset-password", {
        onErrorRedirectUrl: "/auth/forgot-password/reset-password",
        onSuccessRedirectUrl: "/auth/login",
        successMessage:
            "Password reset successfully. Please login with your new password.",
    });

    return response;
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const user = await auth.getUserIdOrNull(request);
    if (user) return redirect("/dashboard");
    return null;
};

export const meta: MetaFunction = () => {
    return [
        { title: "Notify Africa CMS - Reset Password" },
        {
            content: "Create new password",
            name: "description",
        },
    ];
};

const ResetPassword = () => {
    const { handleSubmit, fields } = useManageResetPasswordForm();
    const submit = useSubmitData();
    const { isSubmitting } = useNavigationState();
    const activeToken = useLocationState<{ token: string }>();

    const onSubmit = (data: TypeResetPasswordForm) => {
        return submit({ ...data, token: activeToken?.token });
    };

    return (
        <div className="mx-auto max-w-md space-y-8 px-8 py-16 lg:py-0 xl:max-w-lg">
            <div className="text-center">
                <h1 className="mb-4 text-center text-xl font-semibold md:text-2xl xl:text-3xl">
                    Reset Password
                </h1>
                <p className="mb-1.5 font-medium">Create your new password</p>
                <p className="text-xs text-gray-500">
                    Your new password must be different from previous passwords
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
                <div className="space-y-1 text-xs text-gray-600">
                    <p className="font-medium">Password requirements:</p>
                    <ul className="list-inside list-disc space-y-0.5">
                        <li>At least 8 characters</li>
                        <li>One uppercase letter</li>
                        <li>One lowercase letter</li>
                        <li>One number</li>
                    </ul>
                </div>
                <ModalFormError />
                <BasicButton
                    intent="secondary"
                    loading={isSubmitting}
                    className={
                        "bg-secondary-400 border-secondary-400 w-full py-3 text-base font-medium"
                    }
                >
                    Reset Password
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

export default ResetPassword;

export const ErrorBoundary = () => {
    return (
        <div>
            <GeneralErrorBoundary
                className={"h-auto w-full rounded-lg bg-gray-50 px-10 py-4"}
            />
        </div>
    );
};
