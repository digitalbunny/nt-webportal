import useManageSenderIdForm, {
    type TypeSenderIdForm,
} from "~/routes/dashboard/bulk-sms/sender-ids/new/manage-sender-id-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import BasicButton from "~/components/buttons/basic-button";
import MessageBox from "~/components/message-box";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";
import { SlideOver } from "~/components/slider-over/slide-over";
import useRouteModal from "~/hooks/useRouteModal";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.post("/sender-ids/create", {
        onSuccessRedirectUrl: "/dashboard/sender-ids",
        successMessage: "Successfully created sender id",
    });
};

const NewSenderId = () => {
    const submit = useSubmitData();

    const { isSubmitting } = useNavigationState();
    const { open, closeModal } = useRouteModal();

    const { handleSubmit, fields } = useManageSenderIdForm();

    const onSubmit = (values: TypeSenderIdForm) => {
        submit(values);
    };

    return (
        <SlideOver open={open} onClose={closeModal}>
            <SlideOver.Panel
                size="xl"
                as="form"
                onSubmit={handleSubmit(onSubmit)}
            >
                <SlideOver.Header className="mb-8">
                    <h2 className="font-semibold">Request Sender ID</h2>
                </SlideOver.Header>
                <SlideOver.Content className="space-y-6">
                    <MessageBox intent={"info"}>
                        <MessageBox.Header
                            leading={"🚨"}
                            title="Important Notice"
                        />
                        <MessageBox.Content>
                            <p>
                                Sender ID registration takes 10-14 days. Sender
                                ID must be a maximum of 11 characters, including
                                spaces
                            </p>
                        </MessageBox.Content>
                    </MessageBox>
                    <ModalFormError />
                    {fields.map((field, index) => (
                        <div key={index}>{renderFormField(field)}</div>
                    ))}
                </SlideOver.Content>
                <SlideOver.Footer
                    className={"flex items-center justify-end gap-6"}
                >
                    <BasicButton type="reset" intent="ghost">
                        Cancel
                    </BasicButton>
                    <BasicButton
                        type="submit"
                        intent="primary"
                        loading={isSubmitting}
                    >
                        Request
                    </BasicButton>
                </SlideOver.Footer>
            </SlideOver.Panel>
        </SlideOver>
    );
};

export default NewSenderId;
