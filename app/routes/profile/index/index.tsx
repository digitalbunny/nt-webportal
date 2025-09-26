import {
    type TypeProfileForm,
    useManageProfileForm,
} from "~/routes/profile/index/use-manage-profile-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { type ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import BasicButton from "~/components/buttons/basic-button";
import Card from "~/components/card";
import { Fragment } from "react";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";
import { useGetProfile } from "~/routes/profile/resources";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.patch("/users/me", {
        onErrorRedirectUrl: "/profile/",
        onSuccessRedirectUrl: "/profile/",
        successMessage: "Successfully updated profile information",
    });
};

const Profile = () => {
    const { profile } = useGetProfile();

    const submit = useSubmitData();

    const { isSubmitting } = useNavigationState();
    const { handleSubmit, businessFields, contactFields, personalFields } =
        useManageProfileForm({ profile: profile?.data });

    const onSubmit = (values: TypeProfileForm) => {
        submit(values);
    };

    return (
        <div className="flex h-full flex-col space-y-8 p-8">
            <form
                className="grid grid-cols-1 gap-5 lg:grid-cols-2"
                onSubmit={handleSubmit(onSubmit)}
            >
                <ModalFormError />

                <Card className="space-y-8 p-6 lg:col-span-2 lg:rounded-3xl">
                    <h5 className="font-medium">Personal Information</h5>

                    <div className={"flex gap-8 xl:gap-16"}>
                        <div className="w-2/5 space-y-4">
                            {personalFields.slice(0, 2).map((field) => (
                                <Fragment key={field.name}>
                                    {renderFormField(field)}
                                </Fragment>
                            ))}
                        </div>

                        <div className="flex w-1/3 flex-col items-center justify-center">
                            {renderFormField(personalFields[2])}
                        </div>
                    </div>
                </Card>
                <Card className="space-y-8 p-6 lg:rounded-3xl">
                    <h5 className="font-medium">Company Information</h5>
                    <div className={"space-y-4"}>
                        {businessFields.map((field) => (
                            <Fragment key={field.name}>
                                {renderFormField(field)}
                            </Fragment>
                        ))}
                    </div>
                </Card>

                <Card className="h-full space-y-8 p-6 lg:rounded-3xl">
                    <h5 className="font-medium">Contact Information</h5>
                    <div className={"h-full space-y-4"}>
                        {contactFields.map((field) => (
                            <Fragment key={field.name}>
                                {renderFormField(field)}
                            </Fragment>
                        ))}

                        <BasicButton
                            intent="primary"
                            loading={isSubmitting}
                            className={"mt-auto"}
                        >
                            Save changes
                        </BasicButton>
                    </div>
                </Card>
            </form>
        </div>
    );
};

export default Profile;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
