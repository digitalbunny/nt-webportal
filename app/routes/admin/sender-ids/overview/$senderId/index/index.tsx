import DataList, { type DataListItemProps } from "~/components/data-list";
import Badge from "~/components/badge";
import BasicButton from "~/components/buttons/basic-button";
import Card from "~/components/card";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import { SlideOver } from "~/components/slider-over/slide-over";
import type { TypeSenderId } from "~/routes/dashboard/bulk-sms/sender-ids/resources";
import { useApproveSenderId } from "~/routes/admin/sender-ids/overview/approve";
import { useLocationState } from "r3-utils/hooks";
import { useParams } from "react-router";
import { useRejectSenderId } from "~/routes/admin/sender-ids/overview/reject";

const SenderIdOverviewDetails = () => {
    const { senderId } = useParams();
    const senderIdDetail = useLocationState<TypeSenderId>();
    const { handleApprove, isApproving } = useApproveSenderId(Number(senderId));
    const { handleReject, isRejecting } = useRejectSenderId(Number(senderId));

    const status = senderIdDetail?.status_id;

    const basicDetails: DataListItemProps[] = [
        {
            label: "Customer Name",
            value: `${senderIdDetail?.name}`,
        },
        {
            label: "Sender ID",
            value: `${senderIdDetail?.name}`,
        },
        {
            label: "Status",
            value: status ? (
                <Badge intent={status.intent} className="rounded-xl py-1">
                    {status.label}
                </Badge>
            ) : (
                "N/A"
            ),
            valueClassName: "uppercase",
        },
        {
            label: "Requested At",
            value: `${new Date(senderIdDetail?.created_at ?? "").toDateString()}`,
        },
        {
            label: "Use Case",
            value: `${senderIdDetail?.purpose}`,
        },
    ];

    return (
        <>
            <SlideOver.Header className="border-b border-gray-200 pb-4">
                <h2 className="text-xl font-medium">Request Details</h2>
            </SlideOver.Header>
            <SlideOver.Content className="space-y-6">
                <img
                    src="/images/mail-grid.png"
                    alt="order-complete"
                    className="mx-auto h-56 w-auto"
                />

                <InsureData data={senderIdDetail}>
                    {() => (
                        <Card className="space-y-4 rounded-lg border-gray-200 p-4">
                            <DataList
                                horizontal={true}
                                items={basicDetails}
                                labelClassName="text-sm font-normal"
                                valueClassName="text-sm font-medium"
                                className="space-y-5"
                            />

                            <div className="bg-secondary-800/10 space-y-2 rounded-lg p-2">
                                <h4 className="text-xs text-gray-600">
                                    Sample Text
                                </h4>
                                <div className="min-h-12 w-full rounded-lg bg-white px-3 py-2 text-sm text-gray-500">
                                    {senderIdDetail?.sample}
                                </div>
                            </div>
                        </Card>
                    )}
                </InsureData>

                <Card className="space-y-4 rounded-lg border-gray-200 px-6 py-3">
                    <h5 className="text-primary-900 font-semibold">Actions</h5>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <BasicButton
                            intent="ghost"
                            onClick={handleReject}
                            loading={isApproving}
                        >
                            Reject
                        </BasicButton>

                        <BasicButton
                            intent="secondary"
                            onClick={handleApprove}
                            loading={isRejecting}
                        >
                            Approve
                        </BasicButton>
                    </div>
                </Card>
            </SlideOver.Content>
        </>
    );
};

export default SenderIdOverviewDetails;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
