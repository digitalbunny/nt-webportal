import { type ActionFunctionArgs, useNavigate, useSubmit } from "react-router";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import {
    type CustomizeChatbotFormType,
    useManageCustomizeChatBotForm,
} from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/manage-customize-chatbot-form";
import { FormProvider, type SubmitHandler } from "react-hook-form";
import { Accordion } from "~/components/accordion";
import BasicButton from "~/components/buttons/basic-button";
import ChatBehaviour from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/chat-behaviour";
import ChatUi from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/chat-ui";
import ColoursTheme from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/colours-theme";
import DefaultQuestions from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/default-questions";
import { Fragment } from "react";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import PageHeader from "~/components/page-header";
import renderFormField from "~/utils/render-form-field";
import { RingSpinnerIcon } from "~/components/icons";
import { useGetChatbotStyleFromStyling } from "~/routes/dashboard/ai-chatbot/$chatbotId/styling/resources";
import { useNavigationState } from "r3-utils/hooks";
import WelcomeMessage from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/welcome-message";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const chatbotId = params.chatbotId;

    return await apiRequest.patch(`/chatbot/customization/${chatbotId}`, {
        isFormData: false,
        onErrorRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/styling`,
        onSuccessRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}/styling`,
        successMessage: "Successfully customized chat widget!",
    });
};

const CustomizeChatbotForm = () => {
    const { chatbotStyles, isLoadingChatbotStyles } =
        useGetChatbotStyleFromStyling();
    const navigate = useNavigate();

    const { fields, formMethods, chatbotStyle } = useManageCustomizeChatBotForm(
        { chatbotStyle: chatbotStyles?.data }
    );
    const submit = useSubmit();
    const { isSubmitting } = useNavigationState();

    const onSubmit: SubmitHandler<CustomizeChatbotFormType> = async (
        values
    ) => {
        const transformedData = {
            chatbotName: values.chatbotName,
            chatbotSetup: {
                creativity: values.temperature,
                customPrompt: values.customPrompt,
                personality: values.personality,
            },
            coloursThemes: {
                botMessageBackground: values.botMessageBackground,
                brandColor: values.brandColor,
                userMessageBackground: values.userMessageBackground,
            },
            defaultQuestions: values.defaultQuestions,
            logoUrl: values.logoUrl,
            welcomeMessage: values.welcomeMessage,
        };

        await submit(JSON.stringify(transformedData), {
            encType: "application/json",
            method: "put",
        });
    };

    return (
        <InsureData
            data={chatbotStyle}
            loading={isLoadingChatbotStyles}
            loadingElement={
                <div className={"center h-full"}>
                    <RingSpinnerIcon className={"size-8"} />
                </div>
            }
        >
            <FormProvider {...formMethods}>
                <PageHeader
                    title={"Styling"}
                    description={""}
                    className={"px-8 pt-4 pb-2"}
                    titleClassName={""}
                />
                <div className={"flex w-full justify-center"}>
                    <form
                        className="flex h-full w-full max-w-screen-xl gap-12 px-8"
                        onSubmit={formMethods.handleSubmit(onSubmit)}
                    >
                        <div className="flex max-h-[78vh] w-1/2 flex-col space-y-8 overflow-y-scroll">
                            <div className="space-y-1">
                                <h1 className="text-xl font-semibold">
                                    Chat Styling
                                </h1>
                                <p className="text-sm font-light text-zinc-500">
                                    Customize the look and feel of your chatbot
                                    to match your brand&apos;s identity.
                                </p>
                            </div>
                            <div
                                className={
                                    "no-scrollbar flex h-full max-h-[85vh] flex-col justify-between space-y-8 overflow-y-scroll"
                                }
                            >
                                <div className="space-y-4">
                                    {fields.slice(0, 2).map((field, i) => (
                                        <Fragment key={i}>
                                            {renderFormField(field)}
                                        </Fragment>
                                    ))}
                                </div>
                                <div className="flex-1">
                                    <Accordion
                                        type="multiple"
                                        className="h-full space-y-1"
                                    >
                                        <ChatBehaviour
                                            chatbotStyle={chatbotStyle}
                                            fields={fields}
                                        />
                                        <ColoursTheme />
                                        <WelcomeMessage fields={fields} />
                                        <DefaultQuestions />
                                    </Accordion>
                                </div>
                            </div>
                            <div className="flex justify-end gap-2 pb-2">
                                <BasicButton
                                    intent="ghost"
                                    type={"button"}
                                    onClick={() => navigate(-1)}
                                    className="border-none text-sm font-semibold shadow-sm"
                                >
                                    Cancel
                                </BasicButton>
                                <BasicButton
                                    intent="primary"
                                    className="border-none text-sm font-semibold"
                                    type="submit"
                                    loading={isSubmitting}
                                >
                                    Save Changes
                                </BasicButton>
                            </div>
                        </div>
                        <div className="w-1/2">
                            <ChatUi />
                        </div>
                    </form>
                </div>
            </FormProvider>
        </InsureData>
    );
};

export default CustomizeChatbotForm;
export const ErrorBoundary = () => <GeneralErrorBoundary />;
