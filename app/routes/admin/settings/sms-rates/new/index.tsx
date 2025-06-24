import useManageSmsRatesForm, {
    type TypeSmsRateForm,
} from "~/routes/admin/settings/sms-rates/new/use-manage-sms-rates-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { Fragment } from "react";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Modal from "~/components/modal";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";
import { useGetPricingSchemes } from "~/routes/admin/settings/schemes/resources";
import useRouteModal from "~/hooks/useRouteModal";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.post("/schemes/pricing/create", {
        onErrorRedirectUrl: "/admin/settings/sms-rates/new",
        onSuccessRedirectUrl: "/admin/settings/sms-rates",
        successMessage: "Successfully created a contact",
    });
};

const SmsRatesForm = () => {
    const submit = useSubmitData();

    const { open, closeModal } = useRouteModal();
    const { isSubmitting } = useNavigationState();
    const { schemes } = useGetPricingSchemes();
    const { handleSubmit, fields, isEditing } = useManageSmsRatesForm({
        schemes: schemes?.data ?? [],
    });

    const onSubmit = (values: TypeSmsRateForm) => {
        submit(values);
    };

    return (
        <Modal isOpen={open} onClose={closeModal}>
            <Modal.Panel
                as={"form"}
                onSubmit={handleSubmit(onSubmit)}
                className="w-full md:max-w-xl"
            >
                <Modal.Head
                    title={isEditing ? "Edit SMS Rates" : "Create SMS Rates"}
                    description=""
                    onClose={closeModal}
                />
                <Modal.Content className="space-y-6">
                    <ModalFormError />
                    <div className={"grid grid-cols-1 gap-5 md:grid-cols-2"}>
                        {fields.map((field) => (
                            <Fragment key={field.name}>
                                {renderFormField(field)}
                            </Fragment>
                        ))}
                    </div>
                </Modal.Content>
                <Modal.Footer
                    submitLabel={isEditing ? "Save Changes" : "Add Rates"}
                    isSubmitting={isSubmitting}
                    onCancel={closeModal}
                />
            </Modal.Panel>
        </Modal>
    );
};

export default SmsRatesForm;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
