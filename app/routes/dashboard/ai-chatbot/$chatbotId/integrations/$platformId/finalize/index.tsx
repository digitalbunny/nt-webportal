import { type ActionFunctionArgs, useNavigate, useParams } from "react-router";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import {
    type FinalizeIntegrationFormType,
    useManageFinalizeIntegration,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/$platformId/finalize/manage-finalize-integration";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { Fragment } from "react";
import Modal from "~/components/modal";
import renderFormField from "~/utils/render-form-field";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const chatbotId = params.chatbotId;
    const platformId = params.platformId;

    return apiRequest.patch(
        `/chatbot/integrations/${chatbotId}/${platformId}/contact_details`,
        {
            onSuccessRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/integrations`,
            successMessage: "Integration finalized successfully!",
        }
    );
};

const IntegrationFinalization = () => {
    const { fields, handleSubmit } = useManageFinalizeIntegration();

    const { isBusy, requestMethod } = useNavigationState();
    const navigate = useNavigate();
    const { chatbotId } = useParams();

    const submit = useSubmitData();

    const isSubmitting = isBusy && requestMethod === "POST";

    const onSubmit = async (formValues: FinalizeIntegrationFormType) => {
        await submit(formValues);
    };

    return (
        <div className={"space-y-4"}>
            <div className={"space-y-1"}>
                <h3 className={"text-sm font-medium"}>
                    Complete Your AI Chatbot Integration.
                </h3>
                <p className={"text-primary-400 text-xs"}>
                    {`We're ready to complete your chatbot's integration! Please
                        provide the necessary details below to finalize the process.
                        The information was provided to you using your contact phone.`}
                </p>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className={"space-y-6"}>
                <div className={"space-y-2"}>
                    {fields.map((field) => (
                        <Fragment key={field.name}>
                            {renderFormField(field)}
                        </Fragment>
                    ))}
                </div>
                <Modal.Footer
                    isSubmitting={isSubmitting}
                    onCancel={() =>
                        navigate(
                            `/dashboard/ai-chatbot/${chatbotId}/integrations`
                        )
                    }
                />
            </form>
        </div>
    );
};

export default IntegrationFinalization;
