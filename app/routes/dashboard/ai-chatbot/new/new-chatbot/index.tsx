import { type ActionFunctionArgs, useSubmit } from "react-router";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import {
    ArrowTurnDownRightIcon,
    DocumentIcon,
    LinkIcon,
} from "@heroicons/react/24/outline";
import {
    type NewChatbotFormType,
    useManageNewChatBotForm,
} from "~/routes/dashboard/ai-chatbot/new/new-chatbot/manage-new-chatbot-form";
import React, { Fragment } from "react";
import { redirectWithError, redirectWithSuccess } from "remix-toast";
import BasicButton from "~/components/buttons/basic-button";
import { Controller } from "react-hook-form";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Hide from "~/components/hide";
import LinkButton from "~/components/buttons/link-button";
import { RadioInput } from "~/routes/dashboard/ai-chatbot/new/new-chatbot/radio-input";
import renderFormField from "~/utils/render-form-field";
import { useNavigationState } from "r3-utils/hooks";

export enum TRAINING_METHOD {
    URL = "website",
    DOCUMENT = "document",
}

const trainingMethods = [
    { icon: LinkIcon, id: TRAINING_METHOD.URL, label: "Add Website URL" },
    {
        icon: DocumentIcon,
        id: TRAINING_METHOD.DOCUMENT,
        label: "Upload Document",
    },
];

interface ResponseType {
    message: string;
    knowledge_id: string;
    task_id: string;
    chatbot_id: string;
}

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);
    const response: ResponseType = await apiRequest.post("/knowledge/", {
        isFormData: false,
        successMessage: "Successfully started training",
    });

    if (response.knowledge_id && response.chatbot_id) {
        return redirectWithSuccess(
            `/dashboard/ai-chatbot/new/awaiting-training?knowledge_id=${response.knowledge_id}&&chatbot_id=${response.chatbot_id}`,
            "Successfully started training"
        );
    }

    return redirectWithError(
        `/dashboard/ai-chatbot/new`,
        "Failed to start training"
    );
};

const toolTips = [
    "The url should be written in the following format: https://www.example.com/page-name",
    "The url should be a public website.",
    "You can copy and paste the url of your preferred website.",
    "The bot will read and understand only public content.",
    "Any private content will not be read from the website.",
];

const NewChatbotForm = () => {
    const { fields, handleSubmit, control, watch } = useManageNewChatBotForm();
    const submit = useSubmit();
    const { isSubmitting } = useNavigationState();

    const selectedRadio = watch("knowledge_type");

    const onsubmit = (formData: NewChatbotFormType) => {
        const jsonData = {
            chatbot_name: formData.chatbot_name,
            knowledge_type: formData.knowledge_type,
            urls: [formData.urls],
        };

        submit(JSON.stringify(jsonData), {
            encType: "application/json",
            method: "POST",
        });
    };

    return (
        <form
            className="flex h-[83vh] flex-col"
            onSubmit={handleSubmit(onsubmit)}
        >
            <div className="mx-auto h-full w-full max-w-md">
                <div className="flex h-full flex-col justify-between">
                    <div className={"flex flex-col space-y-8"}>
                        <div>
                            <h1 className="font-semibold">Create Chatbot</h1>
                            <p className="text-sm font-light text-zinc-400">
                                Give your chatbot a clear identity and choose
                                its knowledge base.
                            </p>
                        </div>
                        <div className={"space-y-6"}>
                            {fields.slice(0, 1).map((field, i) => (
                                <Fragment key={i}>
                                    {renderFormField(field)}
                                </Fragment>
                            ))}
                        </div>
                        <div className="space-y-4 pt-4">
                            <h1 className="text-sm font-semibold">
                                Train your assistant
                            </h1>
                            <div>
                                <Controller
                                    name="knowledge_type"
                                    control={control}
                                    render={({ field }) => (
                                        <RadioInput
                                            value={field.value}
                                            onChange={(value) => {
                                                field.onChange(value);
                                            }}
                                            options={trainingMethods}
                                        />
                                    )}
                                />
                            </div>
                            <Hide
                                condition={
                                    selectedRadio !== TRAINING_METHOD.URL
                                }
                            >
                                <div className="">
                                    {fields.slice(1, 2).map((field, i) => (
                                        <Fragment key={i}>
                                            {renderFormField(field)}
                                        </Fragment>
                                    ))}
                                </div>
                                <div
                                    className={
                                        "space-y-2 text-[10px] text-zinc-400"
                                    }
                                >
                                    {toolTips.map((tip, i) => (
                                        <p
                                            key={i}
                                            className={
                                                "flex items-center gap-2"
                                            }
                                        >
                                            <span>
                                                <ArrowTurnDownRightIcon
                                                    className={"size-3"}
                                                />
                                            </span>
                                            {tip}
                                        </p>
                                    ))}
                                </div>
                            </Hide>
                            <Hide
                                condition={
                                    selectedRadio !== TRAINING_METHOD.DOCUMENT
                                }
                            >
                                <div className="">
                                    {fields.slice(2, 3).map((field, i) => (
                                        <Fragment key={i}>
                                            {renderFormField(field)}
                                        </Fragment>
                                    ))}
                                </div>
                            </Hide>
                        </div>
                    </div>
                    <div className="mt-auto flex justify-end gap-2 pb-2">
                        <LinkButton
                            intent="ghost"
                            href="/dashboard/ai-chatbot"
                            className="border-none text-sm font-semibold shadow-sm"
                        >
                            Cancel
                        </LinkButton>
                        <BasicButton
                            loading={isSubmitting}
                            intent="primary"
                            className="border-none text-sm font-semibold"
                            type="submit"
                        >
                            Start Training
                        </BasicButton>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default NewChatbotForm;

export const ErrorBoundary = () => (
    <GeneralErrorBoundary className={"h-full"} />
);
