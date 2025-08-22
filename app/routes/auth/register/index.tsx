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
import useManageRegisterForm, {
    type TypeRegisterForm,
} from "~/routes/auth/register/manage-register-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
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

    return await apiRequest.post("/sign-up", {
        onSuccessRedirectUrl: "/auth/verify",
        successMessage: "Successfully created your account",
    });
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const user = await auth.getUserIdOrNull(request);
    if (user) return redirect("/dashboard");
    return null;
};

export const meta: MetaFunction = () => {
    return [
        { title: "Notify Africa CMS - Sign Up" },
        {
            content: "Notify Africa CMS",
            name: "description",
        },
    ];
};

const Register = () => {
    const { handleSubmit, fields } = useManageRegisterForm();
    const submit = useSubmitData();
    const { isSubmitting } = useNavigationState();

    const onSubmit = (data: TypeRegisterForm) => {
        return submit({ ...data, phone: Number(data.phone) });
    };

    return (
        <div className="mx-auto max-w-md space-y-8 px-8 py-16 lg:py-0 xl:max-w-lg">
            <h1 className="text-center text-xl font-semibold md:text-2xl xl:text-3xl">
                Sign Up
            </h1>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className={"w-full space-y-8"}
            >
                <div className={"grid grid-cols-1 gap-4 lg:grid-cols-2"}>
                    {fields.slice(0, 2).map((field) => (
                        <Fragment key={field.name}>
                            {renderFormField(field)}
                        </Fragment>
                    ))}
                    {fields.slice(2).map((field) => (
                        <div key={field.name} className="lg:col-span-2">
                            {renderFormField(field)}
                        </div>
                    ))}

                    {/* {fields.slice(5).map((field) => (
                        <Fragment key={field.name}>
                            {renderFormField(field)}
                        </Fragment>
                    ))} */}
                </div>
                <ModalFormError />
                <BasicButton
                    intent="secondary"
                    loading={isSubmitting}
                    className={
                        "bg-secondary-400 border-secondary-400 w-full py-3 text-base font-medium"
                    }
                >
                    Next
                </BasicButton>
            </form>

            <div className="space-y-2 pt-12 text-center text-xs text-gray-600 md:text-sm">
                <div className="center gap-2">
                    <p>{"Have an account?"}</p>
                    <Link
                        to={"/auth/login"}
                        className={"text-secondary-600 underline"}
                    >
                        Login
                    </Link>
                </div>
                <p>
                    This page is protected by Google reCAPTCHA to ensure
                    you&rsquo;re not a bot. &nbsp;
                    <Link to={""} className={"text-gray-800 underline"}>
                        Learn more.
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;

export const ErrorBoundary = () => {
    return (
        <div>
            <GeneralErrorBoundary
                className={"h-auto w-full rounded-lg bg-gray-50 px-10 py-4"}
            />
        </div>
    );
};
