import React, { Fragment } from "react";
import useManageApiKeyForm, {
    type ApiKeyFormType,
} from "~/routes/dashboard/api/new/index/manage-new-apikey-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
//import { ApiRequest } from "~/utils/api-request/api-request.server";
import Card from "~/components/card";
import { Controller } from "react-hook-form";
import Hide from "~/components/hide";
import Modal from "~/components/modal";
import { ModalFormError } from "~/components/modal/modal-form-error";
import { redirectWithSuccess } from "remix-toast";
import renderFormField from "~/utils/render-form-field";
import SaveApiKey from "~/routes/dashboard/api/new/index/save-api-key";
import { useActionData } from "react-router";
import useRouteModal from "~/hooks/useRouteModal";

export const action = async () => {
    //const apiRequest = await ApiRequest.init(request);
    // return await apiRequest.post(`/api`, {
    //     onErrorRedirectUrl: `/dashboard/api/new`,
    //     onSuccessRedirectUrl: `/dashboard/api`,
    //     successMessage: "Successfully Created API Key",
    // });

    return redirectWithSuccess(
        "/dashboard/api",
        "Successfully Created API Key"
    );
};

const permissionOptions = [
    { id: 1, name: "Full Access" },
    { id: 2, name: "Read Only" },
];

const NewApiKeyForm = () => {
    const { handleSubmit, fields, control } = useManageApiKeyForm();
    const { isSubmitting } = useNavigationState();
    const submit = useSubmitData();
    const { closeModal } = useRouteModal();
    const actionData = useActionData();

    const onSubmit = (values: ApiKeyFormType) => {
        console.log("submit", values);
        submit(values);
    };

    return (
        <>
            <Hide condition={!actionData}>
                <SaveApiKey />
            </Hide>
            <Hide condition={!!actionData}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Modal.Head
                        title={"Create API Key"}
                        description="Set a name and permissions to control its usage."
                        onClose={closeModal}
                    />
                    <Modal.Content className="space-y-6">
                        <ModalFormError />
                        <div className={"space-y-4"}>
                            {fields.map((field) => (
                                <Fragment key={field.name}>
                                    {renderFormField(field)}
                                </Fragment>
                            ))}
                        </div>
                        <div className={"space-y-2"}>
                            <h2 className={"text-sm"}>Permissions</h2>
                            <div className="flex gap-2">
                                <Controller
                                    name="permission"
                                    control={control}
                                    render={({ field }) => (
                                        <>
                                            {permissionOptions.map(
                                                (permission) => (
                                                    <label
                                                        htmlFor={`permission-${permission.id}`}
                                                        className="flex cursor-pointer gap-2"
                                                        key={permission.id}
                                                    >
                                                        <input
                                                            {...field}
                                                            type="radio"
                                                            id={`permission-${permission.id}`}
                                                            value={
                                                                permission.id
                                                            }
                                                            checked={
                                                                field.value ===
                                                                permission.id
                                                            }
                                                            className="hidden"
                                                        />
                                                        <Card
                                                            className={`px-4 py-2 text-xs transition-colors ${
                                                                field.value ===
                                                                permission.id
                                                                    ? "bg-blue-500 text-white"
                                                                    : "bg-gray-100 hover:bg-gray-200"
                                                            }`}
                                                        >
                                                            {permission.name}
                                                        </Card>
                                                    </label>
                                                )
                                            )}
                                        </>
                                    )}
                                />
                            </div>
                        </div>
                    </Modal.Content>
                    <Modal.Footer
                        submitLabel={"Create"}
                        isSubmitting={isSubmitting}
                        onCancel={closeModal}
                    />
                </form>
            </Hide>
        </>
    );
};

export default NewApiKeyForm;
