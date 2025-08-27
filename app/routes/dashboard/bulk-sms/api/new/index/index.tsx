import {
    type ActionFunctionArgs,
    useActionData,
    useOutletContext,
} from "react-router";
import useManageApiKeyForm, {
    type ApiKeyFormType,
} from "~/routes/dashboard/bulk-sms/api/new/index/manage-new-apikey-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import type { ApiKeyResponse } from "~/routes/dashboard/bulk-sms/api/types";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { Fragment } from "react";
import Hide from "~/components/hide";
import Modal from "~/components/modal";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";
import SaveApiKey from "~/routes/dashboard/bulk-sms/api/new/index/save-api-key";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const response = await apiRequest.post(`/api/api-key`, {
        onErrorRedirectUrl: `/dashboard/bulk-sms/api/new`,
        onSuccessRedirectUrl: `/dashboard/bulk-sms/api`,
        successMessage: "Successfully Created API Key",
    });

    return response;
};

const NewApiKeyForm = () => {
    const { handleSubmit, fields } = useManageApiKeyForm();
    const { isSubmitting } = useNavigationState();
    const submit = useSubmitData();
    const { handleClose } = useOutletContext<{ handleClose: () => void }>();
    const actionData = useActionData<{ data: ApiKeyResponse }>();

    const onSubmit = (values: ApiKeyFormType) => {
        submit(values);
    };

    return (
        <>
            <Hide condition={!actionData?.data}>
                <SaveApiKey data={actionData?.data} onClose={handleClose} />
            </Hide>
            <Hide condition={!!actionData?.data}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Modal.Head
                        title={"Create API Key"}
                        description="Set a name and permissions to control its usage."
                        onClose={handleClose}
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
                        onCancel={handleClose}
                    />
                </form>
            </Hide>
        </>
    );
};

export default NewApiKeyForm;
