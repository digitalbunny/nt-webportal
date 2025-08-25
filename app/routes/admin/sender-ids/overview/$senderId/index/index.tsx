import DataList, { type DataListItemProps } from "~/components/data-list";
import Badge from "~/components/badge";
import BasicButton from "~/components/buttons/basic-button";
import Card from "~/components/card";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import { SlideOver } from "~/components/slider-over/slide-over";
import type { TypeSenderId } from "~/routes/dashboard/bulk-sms/sender-ids/resources";
import { useApproveSenderId } from "app/routes/admin/sender-ids/overview/$senderId/approve";
import { useLocationState } from "r3-utils/hooks";
import { useRejectSenderId } from "app/routes/admin/sender-ids/overview/$senderId/reject";

const SenderIdOverviewDetails = () => {
    const senderIdDetail = useLocationState<TypeSenderId>();
    const { handleApprove, isApproving } = useApproveSenderId();
    const { handleReject, isRejecting } = useRejectSenderId();

    const status = senderIdDetail?.statusId;

    const shouldShowActions =
        senderIdDetail?.statusId.value === 11 ||
        senderIdDetail?.statusId.value === 3;

    const basicDetails: DataListItemProps[] = [
        {
            label: "Customer Name",
            value: `${senderIdDetail?.ownerName}`,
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
            value: `${new Date(senderIdDetail?.createdAt ?? "").toDateString()}`,
        },
        {
            label: "Use Case",
            value: `${senderIdDetail?.description}`,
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

                {!shouldShowActions && (
                    <Card className="space-y-4 rounded-lg border-gray-200 px-6 py-3">
                        <h5 className="text-primary-900 font-semibold">
                            Actions
                        </h5>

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
                )}
            </SlideOver.Content>
        </>
    );
};

export default SenderIdOverviewDetails;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
