import { type ActionFunctionArgs, useParams } from "react-router";
import useManageLinkForm, {
    type LinkFormType,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/links/new/manage-new-url-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { Fragment } from "react";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Modal from "~/components/modal";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";
import useRouteModal from "~/hooks/useRouteModal";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const chatbotId = params.chatbotId;
    return await apiRequest.post("/knowledge/websites/", {
        onErrorRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/links/new`,
        onSuccessRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/links`,
        successMessage: "Successfully added website url",
    });
};

const ContactGroupForm = () => {
    const submit = useSubmitData();
    const { chatbotId } = useParams();
    const { open, closeModal } = useRouteModal();
    const { isSubmitting } = useNavigationState();
    const { handleSubmit, fields } = useManageLinkForm();

    const onSubmit = (values: LinkFormType) => {
        const jsonData = {
            chatbot_name: values.urls,
            created_by: chatbotId,
            urls: [values.urls],
        };

        console.log(["=======dataToSend"], jsonData);
        submit(JSON.stringify(jsonData), {
            encType: "application/json",
            method: "POST",
        });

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
                    title={"Add New Url"}
                    description={"Add new url you want to manage"}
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
                    submitLabel={"Add New Link"}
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
