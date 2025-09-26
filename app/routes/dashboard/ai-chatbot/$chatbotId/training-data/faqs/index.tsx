import { type ActionFunctionArgs, useNavigation } from "react-router";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import {
    type FAQFormType,
    useManageFAQForm,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/faqs/manage-faq-form";
import React, { Fragment, useEffect } from "react";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import BasicButton from "~/components/buttons/basic-button";
import FAQList from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/faqs/faq-list";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import renderFormField from "~/utils/render-form-field";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const chatbotId = params.chatbotId;

    return await apiRequest.post(`/faqs/${chatbotId}`, {
        onErrorRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/faqs`,
        onSuccessRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/training-data/faqs`,
        successMessage: "Successfully created FAQ",
    });
};

const FAQs = () => {
    const { fields, handleSubmit, reset } = useManageFAQForm();
    const submit = useSubmitData();
    const { isSubmitting } = useNavigationState();
    const { state } = useNavigation();
    const onSubmit = (values: FAQFormType) => {
        submit(values);
    };

    useEffect(() => {
        if (state === "idle" && !isSubmitting) {
            reset();
        }
    }, [state, isSubmitting, reset]);

    return (
        <section
            className={"no-scrollbar h-[75vh] space-y-6 overflow-y-scroll"}
        >
            <div>
                <h1 className={"mb-2 font-medium text-gray-400"}>
                    Add New FAQ
                </h1>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className={
                        "space-y-2 rounded-xl border border-gray-200 p-4"
                    }
                >
                    <div className={"space-y-4"}>
                        {fields.map((field, i) => (
                            <Fragment key={i}>
                                {renderFormField(field)}
                            </Fragment>
                        ))}
                    </div>
                    <div className={"flex gap-2"}>
                        <BasicButton intent={"primary"} loading={isSubmitting}>
                            Add New FAQ
                        </BasicButton>
                    </div>
                </form>
            </div>
            <FAQList />
        </section>
    );
};

export default FAQs;
export const ErrorBoundary = () => <GeneralErrorBoundary />;
