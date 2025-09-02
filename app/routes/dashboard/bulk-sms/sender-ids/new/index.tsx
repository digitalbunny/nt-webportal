import useManageSenderIdForm, {
    type TypeSenderIdForm,
} from "~/routes/dashboard/bulk-sms/sender-ids/new/manage-sender-id-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { AccessControl } from "r3-utils/access-control";
import { type ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import BasicButton from "~/components/buttons/basic-button";
import MessageBox from "~/components/message-box";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";
import { SlideOver } from "~/components/slider-over/slide-over";
import { useAppContext } from "~/providers/app-provider";
import { useEffect } from "react";
import useRouteModal from "~/hooks/useRouteModal";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.post("/sms/sender-ids", {
        onErrorRedirectUrl: "/dashboard/bulk-sms/sender-ids/new",
        onSuccessRedirectUrl: "/dashboard/bulk-sms/sender-ids",
        successMessage: "Successfully created sender id",
    });
};

const NewSenderId = () => {
    const submit = useSubmitData();
    const { authUser } = useAppContext();

    const { isSubmitting } = useNavigationState();
    const { open, closeModal } = useRouteModal();

    const { handleSubmit, isEditing, fields, setValue } =
        useManageSenderIdForm();

    // Set default access value based on user role
    useEffect(() => {
        if (authUser?.roleId !== 1) {
            setValue("access", 2);
        }
    }, [authUser?.roleId, setValue]);

    const onSubmit = (values: TypeSenderIdForm) => {
        console.log("form values", values);
        const payload = {
            ...values,
            access: Number(values.access),
        };

        submit(payload);
    };

    return (
        <SlideOver open={open} onClose={closeModal}>
            <SlideOver.Panel
                size="xl"
                as="form"
                onSubmit={handleSubmit(onSubmit)}
                className={"h-[95vh] overflow-y-scroll"}
            >
                <SlideOver.Header className="mb-8">
                    <h2 className="font-semibold">Request Sender ID</h2>
                </SlideOver.Header>
                <SlideOver.Content className="h-[75vh] space-y-6">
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
                    {fields.slice(0, 2).map((field, index) => (
                        <div key={index}>{renderFormField(field)}</div>
                    ))}
                    <AccessControl
                        attributes={{
                            roleId: 1,
                        }}
                    >
                        {fields.slice(2, 3).map((field, index) => (
                            <div key={index}>{renderFormField(field)}</div>
                        ))}
                    </AccessControl>
                    {fields.slice(3, 4).map((field, index) => (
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
                        {isEditing ? "Save Changes" : "Request"}
                    </BasicButton>
                </SlideOver.Footer>
            </SlideOver.Panel>
        </SlideOver>
    );
};

export default NewSenderId;
