import useManageContactForm, {
    type TypeContactForm,
} from "~/routes/dashboard/bulk-sms/contacts/all/new/manage-contact-form";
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

    return await apiRequest.post("/contacts", {
        onErrorRedirectUrl: "/dashboard/bulk-sms/contacts/all",
        onSuccessRedirectUrl: "/dashboard/bulk-sms/contacts/all",
        successMessage: "Successfully created a contact",
    });
};

const ContactForm = () => {
    const submit = useSubmitData();

    const { open, closeModal } = useRouteModal();
    const { isSubmitting } = useNavigationState();
    const { handleSubmit, fields, isEditing } = useManageContactForm();

    const onSubmit = (values: TypeContactForm) => {
        const contact = {
            email: values.email,
            groupIds: values.groupIds.map((group) => group.value),
            names: `${values.firstName} ${values.lastName}`,
            number: values.phoneNumber,
        };

        console.log("Submitting:", JSON.stringify(contact));
        submit(contact);
    };

    return (
        <Modal isOpen={open} onClose={closeModal}>
            <Modal.Panel
                as={"form"}
                onSubmit={handleSubmit(onSubmit)}
                className="w-full md:max-w-md"
            >
                <Modal.Head
                    title={
                        isEditing ? "Edit Contact" : "Create Contact Manually"
                    }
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
                    submitLabel={isEditing ? "Save Changes" : "Add Contact"}
                    isSubmitting={isSubmitting}
                    onCancel={closeModal}
                />
            </Modal.Panel>
        </Modal>
    );
};

export default ContactForm;

export const ErrorBoundary = () => {
    return (
        <GeneralErrorBoundary
            className={"h-auto w-full rounded-xl px-10 py-4"}
        />
    );
};
