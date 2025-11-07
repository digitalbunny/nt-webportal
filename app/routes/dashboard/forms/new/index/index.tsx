import {
    type ActionFunctionArgs,
    redirect,
    useOutletContext,
} from "react-router";
import useManageNewForm, {
    type NewFormType,
} from "~/routes/dashboard/forms/new/manage-new-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
// import type { ApiKeyResponse } from "~/routes/dashboard/bulk-sms/api/types";
// import { ApiRequest } from "~/utils/api-request/api-request.server";
import { Fragment } from "react";
import Modal from "~/components/modal";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";

export const action = async ({ request }: ActionFunctionArgs) => {
    console.log("---- new form action ----");
    console.log(request);
    // const apiRequest = await ApiRequest.init(request);
    // const response = await apiRequest.post(`/api/api-key`, {
    //     onErrorRedirectUrl: `/dashboard/bulk-sms/api/new`,
    //     successMessage: "Successfully Created API Key",
    // });

    // return response;
    return redirect("/dashboard/forms/factory/new");
};

const NewForm = () => {
    const { handleSubmit, fields } = useManageNewForm();
    const { isSubmitting } = useNavigationState();
    const submit = useSubmitData();
    const { handleClose } = useOutletContext<{ handleClose: () => void }>();

    const onSubmit = (values: NewFormType) => {
        submit(values);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Modal.Head
                title={"Create Form"}
                description="Set a name and description for your new form."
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
                submitLabel={"Continue"}
                isSubmitting={isSubmitting}
                onCancel={handleClose}
            />
        </form>
    );
};

export default NewForm;
