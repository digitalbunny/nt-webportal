import useManageGroupForm, {
    type TypeGroupForm,
} from "~/routes/dashboard/bulk-sms/contacts/groups/new/manage-group-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { Fragment } from "react";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Modal from "~/components/modal";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";
import useRouteModal from "~/hooks/useRouteModal";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.post("/groups", {
        onErrorRedirectUrl: "/dashboard/bulk-sms/contacts/groups/new",
        onSuccessRedirectUrl: "/dashboard/bulk-sms/contacts/groups",
        successMessage: "Successfully created a contact group",
    });
};

const ContactGroupForm = () => {
    const submit = useSubmitData();

    const { open, closeModal } = useRouteModal();
    const { isSubmitting } = useNavigationState();
    const { handleSubmit, fields, isEditing } = useManageGroupForm();

    const onSubmit = (values: TypeGroupForm) => {
        submit(values);
    };

    return (
        <Modal isOpen={open} onClose={closeModal}>
            <Modal.Panel
                as={"form"}
                onSubmit={handleSubmit(onSubmit)}
                className="w-full md:max-w-md"
            >
                <Modal.Head
                    // icon={<UserIcon className="size-6" />}
                    title={isEditing ? "Edit Group" : "Create New Group"}
                    description=""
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
                    submitLabel={isEditing ? "Save Changes" : "Create Group"}
                    isSubmitting={isSubmitting}
                    onCancel={closeModal}
                />
            </Modal.Panel>
        </Modal>
    );
};

export default ContactGroupForm;

export const ErrorBoundary = () => {
    return (
        <GeneralErrorBoundary
            className={"h-auto w-full rounded-xl px-10 py-4"}
        />
    );
};
