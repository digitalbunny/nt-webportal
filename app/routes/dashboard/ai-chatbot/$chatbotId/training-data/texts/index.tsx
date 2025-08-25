import React, { Fragment } from "react";
import BasicButton from "~/components/buttons/basic-button";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import renderFormField from "~/utils/render-form-field";
import TextList from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/texts/text-list";
import { useManageTextForm } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/texts/manage-text-form";

const Text = () => {
    const { fields, handleSubmit } = useManageTextForm();

    const onSubmit = () => {};
    return (
        <section
            className={"no-scrollbar h-[75vh] space-y-6 overflow-y-scroll"}
        >
            <div>
                <h1 className={"mb-2 font-medium text-gray-400"}>
                    Add your text to train
                </h1>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className={
                        "space-y-2 rounded-xl border border-gray-200 p-4"
                    }
                >
                    <div>
                        {fields.map((field, i) => (
                            <Fragment key={i}>
                                {renderFormField(field)}
                            </Fragment>
                        ))}
                    </div>
                    <BasicButton intent={"secondary"}>
                        Start Training
                    </BasicButton>
                </form>
            </div>
            <TextList />
        </section>
    );
};

export default Text;
export const ErrorBoundary = () => <GeneralErrorBoundary />;
