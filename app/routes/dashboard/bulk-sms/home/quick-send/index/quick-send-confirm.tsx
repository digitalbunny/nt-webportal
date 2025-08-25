import BasicButton from "~/components/buttons/basic-button";
import Card from "~/components/card";
import DataList from "~/components/data-list";
import type { DataListItemProps } from "~/components/data-list";
import Highlight from "~/components/highlight";
import type { QuickSendActionResponse } from "~/routes/dashboard/bulk-sms/home/quick-send/types";
import { useApproveQuickSend } from "~/routes/dashboard/bulk-sms/home/quick-send/approve";
import { useDisapproveQuickSend } from "~/routes/dashboard/bulk-sms/home/quick-send/disapprove";
import { useNavigationState } from "r3-utils/hooks";
import { useOutletContext } from "react-router";

export type QuickSendConfirmCardProps = {
    data: QuickSendActionResponse;
    isSingleSend?: boolean;
};

const QuickSendConfirmCard = ({
    data,
    isSingleSend = false,
}: QuickSendConfirmCardProps) => {
    const { isLoading, isSubmitting } = useNavigationState();
    const { approve } = useApproveQuickSend();
    const { disapprove } = useDisapproveQuickSend();
    const { onClose } = useOutletContext<{ onClose: () => void }>();
    const messageIds = data.smses.map((sms) => sms.id);

    const handleApproval = async () => approve(messageIds);
    const handleDisapprove = async () => disapprove(messageIds);

    const confirmationDetails: DataListItemProps[] = [
        {
            label: "Balance",
            value: `${data.balance}`,
        },
        {
            label: "Total Messages",
            value: `${data.smses.length}`,
        },
        {
            label: "Schedule",
            value: (
                <Highlight className="bg-secondary-500/20 border-secondary-900/20 rounded-xl py-1 text-[10px] capitalize">
                    immediately
                </Highlight>
            ),
        },
        {
            label: "Total Credits",
            value: `${data.credits_spent}`,
        },
    ];

    return (
        <div className="space-y-4">
            <Card className="border-primary-900/50 bg-primary-800/5 space-y-8 p-5">
                <h5 className="font-medium">
                    {isSingleSend
                        ? "Message sent successfully!"
                        : "Please confirm the following details are correct. Click send to continue or terminate to cancel the process"}
                </h5>
                <DataList
                    items={confirmationDetails}
                    labelClassName="text-xs font-light"
                    valueClassName="text-sm font-normal"
                    className="space-y-5"
                />
                <BasicButton
                    type="reset"
                    intent="ghost"
                    className="w-1/3"
                    onClick={onClose}
                    loading={isLoading}
                >
                    Cancel
                </BasicButton>
            </Card>

            {/* Only show buttons for multiple send */}
            {!isSingleSend && (
                <div className="flex justify-end gap-5">
                    <BasicButton
                        type="button"
                        intent="ghost"
                        onClick={handleDisapprove}
                        loading={isSubmitting}
                        className="w-1/3"
                    >
                        Terminate
                    </BasicButton>

                    <BasicButton
                        type="button"
                        intent="primary"
                        onClick={handleApproval}
                        loading={isSubmitting}
                        className="w-1/3"
                    >
                        Send
                    </BasicButton>
                </div>
            )}
        </div>
    );
};

export default QuickSendConfirmCard;
