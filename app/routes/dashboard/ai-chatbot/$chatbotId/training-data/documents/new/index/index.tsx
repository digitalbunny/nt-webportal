import {
    type ActionFunctionArgs,
    useActionData,
    useNavigate,
    useParams,
} from "react-router";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import useManageDocumentForm, {
    type DocumentFormType,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/documents/new/index/manage-document-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { ArrowTurnDownRightIcon } from "@heroicons/react/24/outline";
import { Controller } from "react-hook-form";
import { DragAndDropFileInput } from "~/components/form-controls/file-input/drag-&-drop-file-input-field";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Modal from "~/components/modal";
import { ModalFormError } from "~/components/modal/modal-form-error";
import { toast } from "sonner";
import { useEffect } from "react";
import { useTrainingProgressStatusContext } from "~/providers/progress-modal-provider";

export const action = async ({ params, request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const chatbotId = params.chatbotId;

    return await apiRequest.post(`/knowledge/document/${chatbotId}`, {
        isFormData: true,
        onErrorRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/documents/new`,
    });
};

const docToolTips = [
    "The document should be a pdf file.",
    "The document should contain content that is relevant to your chatbot.",
    "You document should have all crucial information for your chatbot to understand.",
    "The document should also have a FAQ section, to help your chatbot answer questions.",
    "All your services and contact info should also be included in the document.",
];

const ContactGroupForm = () => {
    const submit = useSubmitData();
    const actionData = useActionData();
    const navigate = useNavigate();

    const { chatbotId } = useParams();
    const { isSubmitting } = useNavigationState();
    const { control, handleSubmit } = useManageDocumentForm();

    const { setKnowledgeId } = useTrainingProgressStatusContext();

    const onSubmit = async (values: DocumentFormType) => {
        const formData = new FormData();
        if (values.files) {
            formData.append("files", values.files);
        }
        await submit(formData, { encType: "multipart/form-data" });
    };

    useEffect(() => {
        if (actionData) {
            navigate(
                `/dashboard/ai-chatbot/${chatbotId}/training-data/documents`
            );
            toast.success("Successfully added document");
            setKnowledgeId(actionData.data.uploadedFile.knowledgeId);
        }
    }, [actionData]);

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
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
                                              url: URL.createObjectURL(value),
                                          }
                                        : undefined
                                }
                                accept=".pdf,.doc,.docx,.txt"
                                placeholder="Upload document (PDF, DOC, DOCX, TXT)"
                            />
                        )}
                    />
                    <div className={"space-y-2 text-[10px] text-zinc-400"}>
                        {docToolTips.map((tip, i) => (
                            <p key={i} className={"flex items-center gap-2"}>
                                <span>
                                    <ArrowTurnDownRightIcon
                                        className={"size-3"}
                                    />
                                </span>
                                {tip}
                            </p>
                        ))}
                    </div>
                </div>
            </Modal.Content>
            <Modal.Footer
                onCancel={() =>
                    navigate(
                        `/dashboard/ai-chatbot/${chatbotId}/training-data/documents`
                    )
                }
                submitLabel={"Start training"}
                isSubmitting={isSubmitting}
            />
        </form>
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
