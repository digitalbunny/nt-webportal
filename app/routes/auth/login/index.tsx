import {
    type ActionFunctionArgs,
    Link,
    type LoaderFunctionArgs,
    type MetaFunction,
    redirect,
} from "react-router";
import useManageLoginForm, {
    type LoginFormType,
} from "~/routes/auth/login/manage-login-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { auth } from "~/utils/singletons";
import BasicButton from "~/components/buttons/basic-button";
import { Fragment } from "react";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { handleLogin } from "~/routes/auth/login/handle-login";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";

export const action = async ({ request }: ActionFunctionArgs) => {
    return await handleLogin(request);
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const user = await auth.getUserIdOrNull(request);
    if (user) return redirect("/dashboard");
    return null;
};

export const meta: MetaFunction = () => {
    return [
        { title: "Notify Africa CMS - Login" },
        {
            content: "Notify Africa CMS",
            name: "description",
        },
    ];
};

const Login = () => {
    const { handleSubmit, fields } = useManageLoginForm();
    const submit = useSubmitData();
    const { isSubmitting } = useNavigationState();

    const onSubmit = (formData: LoginFormType) => {
        return submit(formData);
    };

    return (
        <div className="mx-auto max-w-md space-y-8 px-8 py-16 lg:py-0 xl:max-w-lg">
            <h1 className="text-center text-xl font-semibold md:text-2xl xl:text-3xl">
                Sign In
            </h1>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className={"w-full space-y-8"}
            >
                <div className={"space-y-3.5"}>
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
                    Sign In
                </BasicButton>
                <div className={"items-between text-sm"}>
                    <Link to={""} className={"text-primary"}>
                        Need Help?
                    </Link>
                </div>
            </form>

            <div className="space-y-2 pt-12 text-center text-xs text-gray-600 md:text-sm">
                <div className="center gap-2">
                    <p>{"Don't have an account?"}</p>
                    <Link
                        to={"/auth/register"}
                        className={"text-secondary-600 underline"}
                    >
                        Sign up
                    </Link>
                </div>
                <p>
                    This page is protected by Google reCAPTCHA to ensure
                    you&rsquo;re not a bot. &nbsp;
                    <Link to={""} className={"text-gray-800 underline"}>
                        Learn more.
                    </Link>{" "}
                    &nbsp; For unverified account please click here &nbsp;
                    <Link
                        to={"/auth/verify"}
                        className={"text-secondary-600 underline"}
                    >
                        Verify Account
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;

export const ErrorBoundary = () => {
    return (
        <div>
            <GeneralErrorBoundary
                className={"h-auto w-full rounded-xl px-10 py-4"}
            />
        </div>
    );
};
