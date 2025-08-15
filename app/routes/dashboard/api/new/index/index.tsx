import { type ActionFunctionArgs, useActionData } from "react-router";
import { Fragment, useEffect, useState } from "react";
import useManageApiKeyForm, {
    type ApiKeyFormType,
} from "~/routes/dashboard/api/new/index/manage-new-apikey-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import type { ApiKeyResponse } from "~/routes/dashboard/api/types";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import Hide from "~/components/hide";
import Modal from "~/components/modal";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";
import SaveApiKey from "~/routes/dashboard/api/new/index/save-api-key";
import useRouteModal from "~/hooks/useRouteModal";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    return await apiRequest.post(`/api/api-key`, {
        onErrorRedirectUrl: `/dashboard/api/new`,
        onSuccessRedirectUrl: `/dashboard/api/new`,
        successMessage: "Successfully Created API Key",
    });
};

const NewApiKeyForm = () => {
    const { handleSubmit, fields } = useManageApiKeyForm();
    const { isSubmitting } = useNavigationState();
    const submit = useSubmitData();
    const { closeModal } = useRouteModal();

    const [saveAPIKey, setSaveAPIKey] = useState<ApiKeyResponse>();
    const actionData = useActionData<{ data: ApiKeyResponse }>();

    console.log("actionData", actionData);

    const onSubmit = (values: ApiKeyFormType) => {
        console.log("submit", values);
        submit(values);
    };

    useEffect(() => {
        if (actionData?.data) {
            setSaveAPIKey(actionData.data);
        }
    }, [actionData]);

    return (
        <>
            <Hide condition={!actionData}>
                <>{saveAPIKey && <SaveApiKey data={saveAPIKey} />}</>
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
