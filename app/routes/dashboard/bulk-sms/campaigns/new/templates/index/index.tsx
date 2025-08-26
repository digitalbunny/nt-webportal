import { Fragment, useEffect } from "react";
import useManageTemplateForm, {
    type TypeTemplateForm,
} from "~/routes/dashboard/bulk-sms/templates/new/manage-template-form";
import {
    useNavigationState,
    useSearchParamsState,
    useSubmitData,
} from "r3-utils/hooks";
import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import BasicButton from "~/components/buttons/basic-button";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";
import SearchBox from "~/components/search-box";
import UserTemplates from "~/routes/dashboard/bulk-sms/campaigns/new/templates/user-templates";

import { useNavigate } from "react-router";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.post("/templates", {
        onErrorRedirectUrl: "/dashboard/bulk-sms/campaigns/new/templates",
        onSuccessRedirectUrl: "/dashboard/bulk-sms/campaigns/new/templates",
        successMessage: "Successfully created a message template",
    });
};

export type TempState = "form" | "list";

const Templates = () => {
    const submit = useSubmitData();
    const navigate = useNavigate();

    const { isSubmitting } = useNavigationState();
    const [searchParam, setSearchParam] = useSearchParamsState<{
        temp: TempState;
    }>();
    const { handleSubmit, fields, reset } = useManageTemplateForm();

    const isFormVisible = searchParam.temp == "form";

    const changeTempState = () =>
        setSearchParam({ temp: isFormVisible ? "list" : "form" });

    const onSubmit = (values: TypeTemplateForm) => {
        submit(values);
    };

    useEffect(() => {
        if (isSubmitting) {
            reset();
        }
    }, [isSubmitting]);

    return (
        <div className="space-y-6">
            {searchParam.temp == "form" ? (
                <div className="space-y-4">
                    <BasicButton
                        intent="ghost"
                        onClick={changeTempState}
                        className="mb-4"
                    >
                        ← Back to Templates
                    </BasicButton>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-4"
                    >
                        <ModalFormError />
                        {fields.map((field) => (
                            <Fragment key={field.name}>
                                {renderFormField(field)}
                            </Fragment>
                        ))}

                        <div className="flex items-center justify-end gap-4">
                            <BasicButton
                                type="reset"
                                intent="ghost"
                                onClick={changeTempState}
                                className="min-w-32 border-none bg-gray-200"
                            >
                                Cancel
                            </BasicButton>

                            <BasicButton
                                type="submit"
                                intent="primary"
                                className="min-w-32"
                                loading={isSubmitting}
                            >
                                Save Template
                            </BasicButton>
                        </div>
                    </form>
                </div>
            ) : (
                <>
                    <div className="flex items-center justify-between gap-4">
                        <SearchBox className="max-w-md" />
                        <BasicButton intent="primary" onClick={changeTempState}>
                            New Template
                        </BasicButton>
                    </div>

                    <div className="space-y-4">
                        <UserTemplates maxItems={3} />

                        <div className="flex justify-center pt-4">
                            <BasicButton
                                intent="secondary"
                                onClick={() =>
                                    navigate(
                                        "/dashboard/bulk-sms/campaigns/templates"
                                    )
                                }
                                className="w-full max-w-xs"
                            >
                                View all templates
                            </BasicButton>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Templates;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
