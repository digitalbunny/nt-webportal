import {
    type ActionFunctionArgs,
    useActionData,
    useNavigate,
} from "react-router";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import React, { Fragment, useEffect } from "react";
import useManageLinkForm, {
    type LinkFormType,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/links/new/manage-new-url-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { ArrowTurnDownRightIcon } from "@heroicons/react/24/outline";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Modal from "~/components/modal";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";
import { toast } from "sonner";
import useRouteModal from "~/hooks/useRouteModal";
import { useTrainingProgressStatusContext } from "~/providers/progress-modal-provider";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const chatbotId = params.chatbotId;
    return await apiRequest.post(`/knowledge/website/${chatbotId}`);
};

const webToolTips = [
    "The url should be written in the following format: https://www.example.com/page-name",
    "The url should be a public website.",
    "You can copy and paste the url of your preferred website.",
    "The bot will read and understand only public content.",
    "Any private content will not be read from the website.",
];

const ContactGroupForm = () => {
    const navigate = useNavigate();
    const actionData = useActionData();
    const submit = useSubmitData();

    const { open, closeModal } = useRouteModal();
    const { isSubmitting } = useNavigationState();
    const { handleSubmit, fields } = useManageLinkForm();

    const { setKnowledgeId } = useTrainingProgressStatusContext();

    const onSubmit = async (values: LinkFormType) => {
        const jsonData = {
            urls: [values.urls],
        };

        await submit(JSON.stringify(jsonData), {
            encType: "application/json",
            method: "POST",
        });
    };

    useEffect(() => {
        if (actionData) {
            navigate(
                `/dashboard/ai-chatbot/${actionData.data.chatbotId}/training-data/links`
            );
            toast.success("Successfully added url");
            setKnowledgeId(actionData.data.knowledgeId);
        }
    }, [actionData]);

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
                    <div className={"space-y-2 text-[10px] text-zinc-400"}>
                        {webToolTips.map((tip, i) => (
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
