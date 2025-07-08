import {
    type ActionFunctionArgs,
    useSearchParams,
    useSubmit,
} from "react-router";
import {
    ArrowTurnUpRightIcon,
    DocumentIcon,
    LinkIcon,
} from "@heroicons/react/24/outline";
import {
    type NewChatbotFormType,
    useManageNewChatBotForm,
} from "~/routes/dashboard/ai-chatbot/new/new-chatbot/manage-new-chatbot-form";
import React, { Fragment } from "react";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import BasicButton from "~/components/buttons/basic-button";
import { Controller } from "react-hook-form";
import { DragAndDropFileInput } from "~/components/form-controls/file-input/drag-&-drop-file-input-field";
import Hide from "~/components/hide";
import LinkButton from "~/components/buttons/link-button";
import { RadioInput } from "~/routes/dashboard/ai-chatbot/new/new-chatbot/radio-input";
import renderFormField from "~/utils/render-form-field";
import { useNavigationState } from "r3-utils/hooks";
//import { useProgressModal } from "~/providers/progress-modal-provider";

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

export const action = async ({ params, request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const type = params.type;

    const apiUrl =
        TRAINING_METHOD.URL === type
            ? "/knowledge/websites/"
            : "/knowledge/documents/";

    const isJson = TRAINING_METHOD.URL === type;

    return await apiRequest.post(apiUrl, {
        isFormData: !isJson,
        onErrorRedirectUrl: "/dashboard/ai-chatbot/new",
        onSuccessRedirectUrl: "/dashboard/ai-chatbot",
        successMessage: "Successfully started training",
    });
};

const NewChatbotForm = () => {
    const { fields, handleSubmit, control, watch } = useManageNewChatBotForm();
    const submit = useSubmit();
    const [searchParams, setSearchParams] = useSearchParams();
    const { isSubmitting } = useNavigationState();
    // const { openModal, updateProgress } = useProgressModal();
    // const [isTrainingStarted, setIsTrainingStarted] = useState(false);
    const selectedRadio = watch("type");

    const handleSetSearchParams = (selectedType: string | number) => {
        const params = new URLSearchParams();
        console.log(searchParams);
        params.set("type", String(selectedType));
        setSearchParams(params, {
            preventScrollReset: true,
        });
    };

    //Commented out till when task progress endpoint is working
    //   const startTraining = async () => {
    //   setIsTrainingStarted(true);
    //   openModal();
    //   updateProgress({ message: "Initializing training...", status: "in-progress",  });
    //
    //   // Simulate training progress
    //   for (let i = 0; i <= 100; i += 10) {
    //     await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate work
    //     updateProgress({ message: `Processing step ${i / 10}...` , percentage: i, });
    //   }
    //
    //   // Simulate completion or failure
    //   if (Math.random() > 0.2) { // 80% chance of success
    //     updateProgress({ message: "Training complete!" , status: "complete", });
    //   } else {
    //     updateProgress({ message: "Training failed. Please try again.", status: "failed",  });
    //   }
    //   setIsTrainingStarted(false);
    // };

    const onsubmit = (formData: NewChatbotFormType) => {
        console.log(["======formData"], formData);

        if (selectedRadio === TRAINING_METHOD.URL) {
            const jsonData = {
                chatbot_name: formData.chatbot_name,
                created_by: formData.created_by,
                urls: [formData.urls],
            };

            console.log(["=======dataToSend"], jsonData);
            submit(JSON.stringify(jsonData), {
                encType: "application/json",
                method: "POST",
            });
        } else if (selectedRadio === TRAINING_METHOD.DOCUMENT) {
            const dataToSend = new FormData();
            dataToSend.append("chatbot_name", formData.chatbot_name);
            dataToSend.append("created_by", formData.created_by);

            if (formData.files) {
                if (Array.isArray(formData.files)) {
                    formData.files.forEach((file) => {
                        dataToSend.append("files", file);
                    });
                } else {
                    dataToSend.append("files", formData.files);
                }
            }

            console.log("======= Contents of dataToSend =======");
            for (const [key, value] of dataToSend.entries()) {
                console.log(`${key}:`, value);
            }
            console.log("======================================");

            submit(dataToSend, { method: "POST" });
        }
    };

    console.log(["=======type"], selectedRadio);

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
                            {fields.slice(0, 2).map((field, i) => (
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
                                    name="type"
                                    control={control}
                                    render={({ field }) => (
                                        <RadioInput
                                            value={field.value}
                                            onChange={(value) => {
                                                field.onChange(value);
                                                handleSetSearchParams(value);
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
                                    {fields.slice(2, 3).map((field, i) => (
                                        <Fragment key={i}>
                                            {renderFormField(field)}
                                        </Fragment>
                                    ))}
                                </div>
                                <p
                                    className={
                                        "flex items-center gap-2 text-[10px] text-zinc-400"
                                    }
                                >
                                    <span>
                                        <ArrowTurnUpRightIcon
                                            className={"size-3"}
                                        />
                                    </span>
                                    The bot will read and index public page
                                    content.
                                </p>
                            </Hide>
                            <Hide
                                condition={
                                    selectedRadio !== TRAINING_METHOD.DOCUMENT
                                }
                            >
                                <div className="">
                                    <Controller
                                        name="files"
                                        control={control}
                                        render={({ field: { onChange } }) => (
                                            <DragAndDropFileInput
                                                onChange={(file) => {
                                                    onChange(file);
                                                }}
                                                accept=".pdf,.doc,.docx,.txt"
                                                placeholder="Upload document (PDF, DOC, DOCX, TXT)"
                                            />
                                        )}
                                    />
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
                            intent="secondary"
                            className="bg-secondary-500 border-none text-sm font-semibold text-black"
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
