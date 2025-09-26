import { type ActionFunctionArgs, useNavigate } from "react-router";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import {
    type CustomizeChatbotFormType,
    useManageCustomizeChatBotForm,
} from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/manage-customize-chatbot-form";
import { FormProvider, type SubmitHandler } from "react-hook-form";
import {
    useNavigationState,
    useSearchParamsState,
    useSubmitData,
} from "r3-utils/hooks";
import { Accordion } from "~/components/accordion";
import BasicButton from "~/components/buttons/basic-button";
import ChatBehaviour from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/chat-behaviour";
import ChatUi from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/chat-ui";
import ColoursTheme from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/colours-theme";
import DefaultQuestions from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/default-questions";
import { Fragment } from "react";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { parseSearchParams } from "r3-utils/utils";
import renderFormField from "~/utils/render-form-field";
import { useGetChatbotStyleFromCustomization } from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/resources";
import WelcomeMessage from "~/routes/dashboard/ai-chatbot/new/customize-chatbot/welcome-message";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const { chatbotId } = parseSearchParams(request.url);

    if (!chatbotId) {
        throw new Error("Chatbot ID is required in search params");
    }

    return await apiRequest.patch(`/chatbot/customization/${chatbotId}`, {
        onErrorRedirectUrl: `/dashboard/ai-chatbot/new/customize-chatbot/${chatbotId}`,
        onSuccessRedirectUrl: `/dashboard/ai-chatbot/${chatbotId}`,
        successMessage: "Successfully customized chatbot",
    });
};

const CustomizeChatbotForm = () => {
    const [searchParams] = useSearchParamsState<{ chatbotId: string }>();
    const { chatbotStyles } = useGetChatbotStyleFromCustomization(searchParams);
    const navigate = useNavigate();

    const { chatbotStyle, fields, formMethods } = useManageCustomizeChatBotForm(
        { chatbotStyle: chatbotStyles?.data }
    );

    const submit = useSubmitData();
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
            defaultQuestions: values.defaultQuestions || [],
            logoUrl: values.logoUrl,
            welcomeMessage:
                values.welcomeMessage || `Welcome to ${values.chatbotName}`,
        };

        await submit(transformedData);
    };

    return (
        <FormProvider {...formMethods}>
            <form
                className="flex h-full w-[64rem] gap-4"
                onSubmit={formMethods.handleSubmit(onSubmit)}
            >
                <div className="flex flex-1 flex-col space-y-8 overflow-y-scroll">
                    <div className="space-y-1">
                        <h1 className="text-xl font-semibold">Chat Styling</h1>
                        <p className="text-sm font-light text-zinc-500">
                            Customize the look and feel of your chatbot to match
                            your brand&apos;s identity.
                        </p>
                    </div>
                    <div
                        className={
                            "no-scrollbar h-[60vh] space-y-8 overflow-y-scroll"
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
                                    fields={fields}
                                    chatbotStyle={chatbotStyle}
                                />
                                <ColoursTheme />
                                <WelcomeMessage fields={fields} />
                                <DefaultQuestions />
                            </Accordion>
                        </div>
                    </div>
                    <div className="mt-auto flex justify-end gap-2 pb-0.5">
                        <BasicButton
                            type={"button"}
                            onClick={() => navigate(-1)}
                            intent="ghost"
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
        </FormProvider>
    );
};

export default CustomizeChatbotForm;
export const ErrorBoundary = () => <GeneralErrorBoundary />;
