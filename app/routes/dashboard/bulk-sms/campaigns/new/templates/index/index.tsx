import { Fragment, useEffect } from "react";
import { type QueryTabPanel, QueryTabs } from "~/components/tabs/query-tabs";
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

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.post("/templates/create", {
        onSuccessRedirectUrl:
            "/dashboard/campaigns/new/templates?tap=templates",
        successMessage: "Successfully created a message template",
    });
};

const templateTabs: QueryTabPanel[] = [
    {
        id: "templates",
        name: "My Templates",
    },
    {
        id: "library",
        name: "Template Library",
    },
];

export type TempState = "form" | "list";

const Templates = () => {
    const submit = useSubmitData();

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
        <QueryTabs tabs={templateTabs}>
            <div className="space-y-6">
                <section className="flex items-center justify-between gap-4">
                    <BasicButton intent="primary" onClick={changeTempState}>
                        {isFormVisible ? "Back to Templates" : "New Template"}
                    </BasicButton>
                </section>

                {searchParam.temp == "form" ? (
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
                ) : (
                    <UserTemplates />
                )}
            </div>

            <div className="space-y-6">
                <div className="flex">
                    <SearchBox />
                </div>

                <UserTemplates />
            </div>
        </QueryTabs>
    );
};

export default Templates;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
