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
import { Fragment, useEffect, useState } from "react";
import {
    useManageWhatsappIntegration,
    type WhatsappIntegrationFormType,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/$platformId/index/manage-whatsapp-integration";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import Card from "~/components/card";
import Hide from "~/components/hide";
import Modal from "~/components/modal";
import renderFormField from "~/utils/render-form-field";
import { toast } from "sonner";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const chatbotId = params.chatbotId;
    const platformId = params.platformId;

    return apiRequest.post(`/chatbot/integrations/${chatbotId}/${platformId}`);
};

const WhatsappIntegration = () => {
    const { fields, handleSubmit } = useManageWhatsappIntegration();
    const [confirmed, setConfirmed] = useState(false);

    const { isBusy, requestMethod } = useNavigationState();
    const navigate = useNavigate();
    const { chatbotId } = useParams();

    const actionData = useActionData();
    const submit = useSubmitData();

    const isSubmitting = isBusy && requestMethod === "POST";

    const onSubmit = async (formValues: WhatsappIntegrationFormType) => {
        await submit(formValues);
    };

    useEffect(() => {
        console.log(["===> Action Data"], actionData);
        if (actionData) {
            if (actionData.status == 201) setConfirmed(true);
            else toast.error(actionData?.data.detail);
        }
    }, [actionData]);

    return (
        <div className={"w-[30vw] space-y-4"}>
            <Hide condition={confirmed}>
                <div className={"space-y-1"}>
                    <h3 className={"text-sm font-medium"}>
                        Welcome to Whatsapp integration with your AI chatbot.
                    </h3>
                    <p className={"text-primary-400 text-xs"}>
                        This will require you to provide a business phone number
                        apart from your existing whatsapp contact number, as
                        well as your personal contact number.
                    </p>
                </div>
            </Hide>
            <form onSubmit={handleSubmit(onSubmit)} className={"space-y-6"}>
                <Hide condition={confirmed}>
                    <div className={"space-y-4"}>
                        {fields.map((field) => (
                            <Fragment key={field.name}>
                                {renderFormField(field)}
                            </Fragment>
                        ))}
                    </div>
                </Hide>
                <Hide condition={!confirmed}>
                    <Card className="space-y-2 p-3">
                        <h3 className="text-secondary-500 font-medium">
                            WhatsApp integration has been set up successfully.
                        </h3>
                        <p className="text-primary-500 text-xs">
                            Your request has been received and is currently
                            being processed. This may take up to 24 hours. You
                            can check the status of your integration anytime by
                            visiting the Integrations page. The status will show
                            as <strong>Pending</strong>,{" "}
                            <strong>Processing</strong>, or{" "}
                            <strong>Completed</strong> depending on the current
                            stage.
                        </p>
                    </Card>
                </Hide>
                <Modal.Footer
                    hideSubmit={confirmed}
                    isSubmitting={isSubmitting}
                    onCancel={() =>
                        navigate(
                            `/dashboard/ai-chatbot/${chatbotId}/integrations`
                        )
                    }
                    cancelLabel={confirmed ? "Continue" : "Cancel"}
                />
            </form>
        </div>
    );
};

export default WhatsappIntegration;
