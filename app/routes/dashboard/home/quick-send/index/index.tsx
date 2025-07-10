import {
    type ActionFunctionArgs,
    useActionData,
    useOutletContext,
} from "react-router";
import { cn, getFileSize } from "~/utils";
import useManageQuickSendForm, {
    type TypeQuickSendForm,
} from "~/routes/dashboard/home/quick-send/index/manage-quick-send-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import BasicButton from "~/components/buttons/basic-button";
import { DragAndDropFileInput } from "~/components/form-controls/file-input/drag-&-drop-file-input-field";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Hide from "~/components/hide";
import Highlight from "~/components/highlight";
import { ModalFormError } from "~/components/modal/modal-form-error";
import type { QuickSendActionResponse } from "~/routes/dashboard/home/quick-send/types";
import QuickSendConfirm from "~/routes/dashboard/home/quick-send/index/quick-send-confirm";
import renderFormField from "~/utils/render-form-field";
import { SlideOver } from "~/components/slider-over/slide-over";
import { toast } from "sonner";
import { useGetBalance } from "~/routes/dashboard/campaigns/resources/balances";
import { useGetSenderIdList } from "~/routes/dashboard/sender-ids/resources";
import { useState } from "react";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const contentType = request.headers.get("content-type");

    const isFormData = contentType?.includes("form-data");
    const url = isFormData ? "/smses/file/send" : "/send-sms";

    return await apiRequest.post(url, {
        isFormData: isFormData,
    });
};

const QuickSend = () => {
    const submit = useSubmitData();
    const actionData = useActionData<{ data: QuickSendActionResponse }>();

    const { isSubmitting, isLoading } = useNavigationState();
    const { senderIds } = useGetSenderIdList();
    const { balance } = useGetBalance();

    const [excelFile, setExcelFile] = useState<File | undefined>(undefined);

    const currentBalance = balance?.data.balance ?? 0;

    const {
        handleSubmit,
        fields,
        setError,
        message,
        recipients,
        inputMessageCount,
    } = useManageQuickSendForm({
        senderIds: senderIds?.data ?? [],
    });

    const { onClose } = useOutletContext<{ onClose: () => void }>();

    const handleFileChange = (file: File) => {
        const [unit, size] = getFileSize(file);

        if (unit === "MB" && size > 5)
            return toast.error(`Size should be less than 5 MB!`);

        return setExcelFile(file);
    };

    const onSubmit = (values: TypeQuickSendForm) => {
        if (excelFile == undefined && recipients == "") {
            setError("recipients", {
                message: `receipients must be provided either by 
                uploading file with contacts or writing them manually`,
            });
        }
        if (excelFile) {
            const formData = new FormData();

            formData.append("schedule", values.schedule);
            formData.append("sender_id", values.sender_id);
            formData.append("message", values.sms);
            formData.append("sms_file", excelFile);

            submit(formData, { encType: "multipart/form-data" });
        } else {
            submit({
                ...values,
                recipients: values?.recipients
                    ?.split(",")
                    .map((el: string) => ({
                        number: Number(el),
                    })),
            });
        }
    };

    return (
        <>
            <Hide condition={actionData == undefined}>
                <div className="p-5 pt-16">
                    {actionData && <QuickSendConfirm data={actionData.data} />}
                </div>
            </Hide>

            <Hide condition={actionData !== undefined}>
                <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                    <SlideOver.Header>
                        <h2 className="font-semibold">Quick Send</h2>
                    </SlideOver.Header>
                    <SlideOver.Content className="space-y-6">
                        <ModalFormError />
                        <div className="space-y-1.5">
                            {renderFormField(fields[0])}
                            <DragAndDropFileInput
                                accept=".csv, .xls, .xlsx"
                                placeholder={"Accepted file types: XLS or XLSX"}
                                onChange={handleFileChange}
                                fileCardOption="tile"
                            />
                        </div>

                        {fields.slice(2).map((field, index) => (
                            <div key={index}>{renderFormField(field)}</div>
                        ))}
                        <div
                            className={cn(
                                "flex items-center justify-between gap-3",
                                "text-[10px] text-gray-600"
                            )}
                        >
                            <Highlight>
                                Message balance, {currentBalance}
                            </Highlight>
                            <div>
                                {message.length !== 0
                                    ? `${message.length}/160`
                                    : "0/0"}{" "}
                                {" - "} {inputMessageCount}
                            </div>
                        </div>
                    </SlideOver.Content>
                    <SlideOver.Footer
                        className={"flex items-center justify-end gap-5"}
                    >
                        <BasicButton
                            type="reset"
                            intent="ghost"
                            className="w-1/3"
                            onClick={onClose}
                            loading={isLoading}
                        >
                            Cancel
                        </BasicButton>
                        <BasicButton
                            type="submit"
                            intent="primary"
                            loading={isSubmitting}
                            className="w-1/3"
                        >
                            Continue
                        </BasicButton>
                    </SlideOver.Footer>
                </form>
            </Hide>
        </>
    );
};

export default QuickSend;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
