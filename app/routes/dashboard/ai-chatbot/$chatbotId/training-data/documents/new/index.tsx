import useManageDocumentForm, {
    type DocumentFormType,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/documents/new/manage-document-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { Controller } from "react-hook-form";
import { DragAndDropFileInput } from "~/components/form-controls/file-input/drag-&-drop-file-input-field";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Modal from "~/components/modal";
import { ModalFormError } from "~/components/modal/modal-form-error";
import useRouteModal from "~/hooks/useRouteModal";

export const action = async ({ params, request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const chatbotId = params.chatbotId;

    return await apiRequest.post(`/knowledge/documents/`, {
        onErrorRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/documents/new`,
        onSuccessRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/documents`,
        successMessage: "Successfully added document",
    });
};

const ContactGroupForm = () => {
    const submit = useSubmitData();

    const { open, closeModal } = useRouteModal();
    const { isSubmitting } = useNavigationState();
    const { control, handleSubmit, isEditing } = useManageDocumentForm();

    const onSubmit = (values: DocumentFormType) => {
        submit(values);
    };

    return (
        <Modal isOpen={open} onClose={closeModal}>
            <Modal.Panel
                as={"form"}
                onSubmit={handleSubmit(onSubmit)}
                className="w-full md:max-w-lg"
            >
                <Modal.Head
                    // icon={<UserIcon className="size-6" />}
                    title={isEditing ? "Edit Group" : "Train with document"}
                    description={
                        isEditing
                            ? "Edit url that you added"
                            : "Upload document file you train with"
                    }
                    onClose={closeModal}
                />
                <Modal.Content className="space-y-6">
                    <ModalFormError />
                    <div className={"space-y-4"}>
                        <Controller
                            name="files"
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <DragAndDropFileInput
                                    onChange={(file) => {
                                        onChange(file);
                                    }}
                                    defaultFileValue={
                                        value
                                            ? {
                                                  name: value.name,
                                                  url: URL.createObjectURL(
                                                      value
                                                  ),
                                              }
                                            : undefined
                                    }
                                    accept=".pdf,.doc,.docx,.txt"
                                    placeholder="Upload document (PDF, DOC, DOCX, TXT)"
                                />
                            )}
                        />
                    </div>
                </Modal.Content>
                <Modal.Footer
                    submitLabel={isEditing ? "Save Changes" : "Start training"}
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
