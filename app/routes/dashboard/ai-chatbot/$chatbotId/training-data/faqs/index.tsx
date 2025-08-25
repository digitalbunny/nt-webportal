import React, { Fragment } from "react";
import BasicButton from "~/components/buttons/basic-button";
import { DocumentIcon } from "@heroicons/react/24/outline";
import FAQList from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/faqs/faq-list";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import LinkButton from "~/components/buttons/link-button";
import renderFormField from "~/utils/render-form-field";
import { useManageFAQForm } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/faqs/manage-faq-form";

const FAQs = () => {
    const { fields, handleSubmit } = useManageFAQForm();
    const onSubmit = () => {};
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
                        <BasicButton intent={"secondary"}>
                            Add New FAQ
                        </BasicButton>
                        <LinkButton
                            leftIcon={<DocumentIcon className={"size-4"} />}
                            intent={"ghost"}
                        >
                            Import
                        </LinkButton>
                    </div>
                </form>
            </div>
            <FAQList />
        </section>
    );
};

export default FAQs;
export const ErrorBoundary = () => <GeneralErrorBoundary />;
