import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import useManageDocumentForm, {
    type DocumentFormType,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/documents/new/manage-document-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import type { ActionFunctionArgs } from "react-router";
import { Controller } from "react-hook-form";
import { DragAndDropFileInput } from "~/components/form-controls/file-input/drag-&-drop-file-input-field";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Modal from "~/components/modal";
import { ModalFormError } from "~/components/modal/modal-form-error";
import useRouteModal from "~/hooks/useRouteModal";

export const action = async ({ params, request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const chatbotId = params.chatbotId;

    return await apiRequest.post(`/knowledge/document/${chatbotId}`, {
        isFormData: true,
        onErrorRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/documents/new`,
        onSuccessRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/documents`,
        successMessage: "Successfully added document",
    });
};

const ContactGroupForm = () => {
    const submit = useSubmitData();

    const { open, closeModal } = useRouteModal();
    const { isSubmitting } = useNavigationState();
    const { control, handleSubmit } = useManageDocumentForm();

    const onSubmit = async (values: DocumentFormType) => {
        const formData = new FormData();
        if (values.files) {
            formData.append("files", values.files);
        }
        await submit(formData, { encType: "multipart/form-data" });
    };

    return (
        <Modal isOpen={open} onClose={closeModal}>
            <Modal.Panel
                as={"form"}
                onSubmit={handleSubmit(onSubmit)}
                className="w-full md:max-w-lg"
            >
                <Modal.Head
                    title={"Train with document"}
                    description={"Upload document file you train with"}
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
                                    loading={false}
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
                    submitLabel={"Start training"}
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
