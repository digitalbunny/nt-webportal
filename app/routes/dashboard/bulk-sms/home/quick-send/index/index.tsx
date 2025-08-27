import {
    type ActionFunctionArgs,
    useActionData,
    useOutletContext,
} from "react-router";
import { useEffect, useState } from "react";
import useManageQuickSendForm, {
    type TypeQuickSendForm,
} from "~/routes/dashboard/bulk-sms/home/quick-send/index/manage-quick-send-form";
import {
    useNavigationState,
    useSearchParamsState,
    useSubmitData,
} from "r3-utils/hooks";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import BasicButton from "~/components/buttons/basic-button";
import { DragAndDropFileInput } from "~/components/form-controls/file-input/drag-&-drop-file-input-field";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { getFileSize } from "~/utils";
import Hide from "~/components/hide";
import Highlight from "~/components/highlight";
import { ModalFormError } from "~/components/modal/modal-form-error";
import type { QuickSendActionResponse } from "~/routes/dashboard/bulk-sms/home/quick-send/types";
import QuickSendConfirm from "~/routes/dashboard/bulk-sms/home/quick-send/index/quick-send-confirm";
import renderFormField from "~/utils/render-form-field";
import { SlideOver } from "~/components/slider-over/slide-over";
import { toast } from "sonner";
import { useGetBalance } from "~/routes/dashboard/bulk-sms/campaigns/resources/balances";
import { useGetSenderIdList } from "~/routes/dashboard/bulk-sms/sender-ids/resources";

export enum QuickSendTabEnum {
    SINGLE = "single",
    MULTIPLE = "multiple",
}

export const QuickSendTabOptions = [
    {
        id: QuickSendTabEnum.SINGLE,
        name: "Send to One",
    },
    {
        id: QuickSendTabEnum.MULTIPLE,
        name: "Send to Many",
    },
];

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const contentType = request.headers.get("content-type");

    const isFormData = contentType?.includes("form-data");
    if (isFormData)
        return await apiRequest.post("/sms/file-upload", {
            isFormData: true,
            onErrorRedirectUrl: "/dashboard/bulk-sms/home/quick-send",
            onSuccessRedirectUrl: "/dashboard/bulk-sms/home/quick-send",
        });

    return await apiRequest.post("/sms/messages", {
        isFormData: false,
        onErrorRedirectUrl: "/dashboard/bulk-sms/home?tab=single",
        onSuccessRedirectUrl: "/dashboard/bulk-sms/home",
        successMessage: "Successfully sent message!",
    });
};

const QuickSend = () => {
    const submit = useSubmitData();
    const actionData = useActionData<{ data: QuickSendActionResponse }>();
    const [isSingleSendMode, setIsSingleSendMode] = useState(false);

    console.log("actionData", actionData?.data);

    const { isSubmitting } = useNavigationState();
    const { senderIds } = useGetSenderIdList();
    const { balance } = useGetBalance();

    const [searchParam, setSearchParam] = useSearchParamsState<{
        tab: string;
    }>();

    const [excelFile, setExcelFile] = useState<File | undefined>(undefined);

    const currentBalance = balance?.data.balance ?? 0;

    const {
        handleSubmit,
        fields,
        setError,
        message,
        recipient,
        inputMessageCount,
        setValue,
    } = useManageQuickSendForm({
        senderIds: senderIds?.data ?? [],
    });

    const { onClose } = useOutletContext<{ onClose: () => void }>();

    const isMultipleTab = searchParam.tab === QuickSendTabEnum.MULTIPLE;

    useEffect(() => {
        if (searchParam.tab == undefined) {
            setSearchParam({ tab: QuickSendTabOptions[0].id });
        }
    }, []);

    const handleTabChange = (id: string) => {
        setSearchParam({ tab: id });
        setExcelFile(undefined);
        setValue("recipient", "");
    };

    const handleFileChange = (file: File) => {
        const [unit, size] = getFileSize(file);

        if (unit === "MB" && size > 5)
            return toast.error(`Size should be less than 5 MB!`);

        return setExcelFile(file);
    };

    const onSubmit = (values: TypeQuickSendForm) => {
        setIsSingleSendMode(false);
        if (excelFile == undefined && recipient == "") {
            setError("recipient", {
                message: `receipients must be provided either by 
                uploading file with contacts or writing them manually`,
            });
        }
        if (excelFile) {
            const formData = new FormData();

            formData.append("senderId", values.senderId);
            formData.append("content", values.content);
            formData.append("file", excelFile);

            submit(formData, { encType: "multipart/form-data" });
        } else {
            console.log("values to be submitted", values);
            submit({
                ...values,
                recipients: values?.recipient?.split(",").map((el: string) => ({
                    number: Number(el),
                })),
                scheduledAt: null,
            });
        }
    };

    return (
        <>
            <form className="h-full" onSubmit={handleSubmit(onSubmit)}>
                <Hide condition={actionData == undefined || isSingleSendMode}>
                    <div className="p-5 pt-16">
                        {actionData && !isSingleSendMode && (
                            <QuickSendConfirm
                                data={actionData.data}
                                isSingleSend={isSingleSendMode}
                            />
                        )}
                    </div>
                </Hide>

                <Hide condition={actionData !== undefined}>
                    <div className="flex h-full flex-col justify-between">
                        <SlideOver.Header>
                            <h2 className="font-semibold">Quick Send</h2>
                        </SlideOver.Header>

                        <div className="mb-4 px-5 py-3">
                            <div className="flex gap-2">
                                {QuickSendTabOptions.map((option) => (
                                    <BasicButton
                                        key={option.id}
                                        intent={
                                            searchParam.tab === option.id
                                                ? "primary"
                                                : "ghost"
                                        }
                                        type="button"
                                        onClick={() =>
                                            handleTabChange(option.id)
                                        }
                                        className="flex-1"
                                    >
                                        {option.name}
                                    </BasicButton>
                                ))}
                            </div>
                        </div>

                        <SlideOver.Content className="space-y-6">
                            <ModalFormError />
                            {!isMultipleTab ? (
                                <div className="space-y-2">
                                    {renderFormField(fields[0])}
                                </div>
                            ) : (
                                <>
                                    <div className="space-y-2">
                                        {renderFormField(fields[1])}
                                    </div>
                                    <div className="space-y-1.5">
                                        <DragAndDropFileInput
                                            accept=".csv, .xls, .xlsx"
                                            placeholder={
                                                "Accepted file types: XLS or XLSX"
                                            }
                                            onChange={handleFileChange}
                                            fileCardOption="tile"
                                        />
                                    </div>
                                </>
                            )}

                            {fields.slice(2, 4).map((field, index) => (
                                <div key={index}>{renderFormField(field)}</div>
                            ))}

                            <div className="flex items-center justify-between gap-3 text-[10px] text-gray-600">
                                <Highlight>
                                    Message balance: {currentBalance}
                                </Highlight>
                                <div>
                                    {message.length !== 0
                                        ? `${message.length}/160`
                                        : "0/0"}{" "}
                                    {" - "} {inputMessageCount}
                                </div>
                            </div>
                        </SlideOver.Content>

                        <SlideOver.Footer className="mt-auto flex items-center justify-end gap-5">
                            <BasicButton
                                type="button"
                                intent="ghost"
                                className="w-1/3"
                                onClick={onClose}
                            >
                                Cancel
                            </BasicButton>
                            {!isMultipleTab ? (
                                <BasicButton
                                    type="submit"
                                    intent="primary"
                                    loading={isSubmitting}
                                    className="w-1/3"
                                >
                                    Send
                                </BasicButton>
                            ) : (
                                <BasicButton
                                    type="submit"
                                    intent="primary"
                                    loading={isSubmitting}
                                    className="w-1/3"
                                >
                                    Continue
                                </BasicButton>
                            )}
                        </SlideOver.Footer>
                    </div>
                </Hide>
            </form>
        </>
    );
};

export default QuickSend;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
