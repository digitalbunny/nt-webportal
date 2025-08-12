import {
    useManageBusinessForm,
    type WhatsappBusinessFormType,
} from "~/routes/dashboard/whatsapp-business/new/manage-business-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import BasicButton from "~/components/buttons/basic-button";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import { Fragment } from "react";
import LinkButton from "~/components/buttons/link-button";
import renderFormField from "~/utils/render-form-field";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.post("/api/v1/whatsapp-business", {
        onSuccessRedirectUrl: "/dashboard/whatsapp-business",
        successMessage: "Successfully created whatsapp business!",
    });
};

const WhatsappBusinessForm = () => {
    const { fields, handleSubmit } = useManageBusinessForm();
    const { isSubmitting } = useNavigationState();
    const submit = useSubmitData();

    const onSubmit = async (formValues: WhatsappBusinessFormType) => {
        console.log(formValues);
        await submit(formValues);
    };

    return (
        <div className="center flex h-full flex-col space-y-4 p-8">
            <div className={"w-full"}>
                <LinkButton
                    href="/dashboard/whatsapp-business"
                    leftIcon={<ChevronLeftIcon className="size-3" />}
                    intent="ghost"
                    className="border-none p-0"
                >
                    Back to Businesses
                </LinkButton>
            </div>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className={"h-full w-160 space-y-8"}
            >
                <div className="space-y-1">
                    <h2
                        className={
                            "text-primary-950 text-lg font-medium lg:text-xl"
                        }
                    >
                        Create Whatsapp Business
                    </h2>

                    <p className="text-xs text-gray-500 lg:text-sm">
                        Add a whatsapp business for management!
                    </p>
                </div>
                <div className={"grid grid-cols-2 gap-2"}>
                    {fields.map((field) => (
                        <Fragment key={field.name}>
                            {renderFormField(field)}
                        </Fragment>
                    ))}
                </div>
                <div className="flex justify-end gap-2">
                    <LinkButton
                        intent="ghost"
                        href="/dashboard/ai-chatbot"
                        className="border-none text-sm font-semibold shadow-sm"
                    >
                        Cancel
                    </LinkButton>
                    <BasicButton
                        loading={isSubmitting}
                        intent="secondary"
                        className="bg-secondary-500 border-none text-sm font-semibold text-black"
                        type="submit"
                    >
                        Submit
                    </BasicButton>
                </div>
            </form>
        </div>
    );
};

export default WhatsappBusinessForm;
