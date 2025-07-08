import DataList, { type DataListItemProps } from "~/components/data-list";
import {
    PaymentBreakDownLoader,
    PaymentDetailLoader,
} from "~/routes/dashboard/bulk-sms/payments/$paymentId/index/loading-elements";
import Card from "~/components/card";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Highlight from "~/components/highlight";
import InsureData from "~/components/insure-data";
import { SlideOver } from "~/components/slider-over/slide-over";
import { useGetCampaignsDetail } from "~/routes/dashboard/bulk-sms/campaigns/all/$campaignId/resources";
import { useParams } from "react-router";

const CampaignDetails = () => {
    const { campaignId } = useParams();
    const { campaignDetails, isLoading } = useGetCampaignsDetail({
        campaignId: Number(campaignId),
    });

    const campaign = campaignDetails?.data.campaign;
    const statistics = campaignDetails?.data.stats;

    const basicDetails: DataListItemProps[] = [
        {
            label: "Customer Name",
            value: `${campaign?.created_by}`,
        },
        {
            label: "Campaign Name",
            value: `${campaign?.name}`,
        },
        {
            label: "Schedule Type",
            value: `${campaign?.schedule}`,
            valueClassName: "uppercase",
        },
        {
            label: "Start Date",
            value: campaign?.start_date
                ? new Date(campaign?.start_date).toDateString()
                : "N/A",
        },
        {
            label: "End Date",
            value: campaign?.end_date
                ? new Date(campaign?.end_date).toDateString()
                : "N/A",
        },
        {
            label: "Time",
            value: `${campaign?.time ?? "N/A"}`,
        },
        {
            label: "Sender ID",
            value: `${campaign?.sender_id}`,
        },
        {
            label: "Groups",
            value:
                campaign?.groups.map((group) => (
                    <Highlight
                        className="bg-secondary-500/20 border-secondary-900/20 rounded-xl py-1 text-[10px] capitalize"
                        key={group.id}
                    >
                        {group.name}
                    </Highlight>
                )) ?? "N/A",
            valueClassName: "flex gap-1",
        },
    ];

    const metricDetails: DataListItemProps[] = [
        {
            label: "Total Recipients",
            value: `${statistics?.total_messages.toLocaleString()}`,
        },
        {
            label: "Message Delievered",
            value: `${statistics?.delivered_messages}`,
        },
        {
            label: "Delivery Rate (%)",
            value: `${statistics?.delivery_rate}`,
        },
    ];

    return (
        <>
            <SlideOver.Header className="border-b border-gray-200 pb-4">
                <h2 className="text-xl font-medium">Campaign Report</h2>
            </SlideOver.Header>
            <SlideOver.Content className="space-y-6">
                <img
                    src="/images/message-grid.png"
                    alt="order-complete"
                    className="mx-auto h-56 w-auto"
                />

                <InsureData
                    data={campaignDetails}
                    loading={isLoading}
                    loadingElement={<PaymentDetailLoader />}
                >
                    {() => (
                        <Card className="rounded-lg border-gray-200 p-4">
                            <DataList
                                horizontal={true}
                                items={basicDetails}
                                labelClassName="text-sm font-normal"
                                valueClassName="text-sm font-medium"
                                className="space-y-5"
                            />
                        </Card>
                    )}
                </InsureData>

                <InsureData
                    data={campaignDetails}
                    loading={isLoading}
                    loadingElement={<PaymentBreakDownLoader />}
                >
                    {() => (
                        <Card className="rounded-lg border-gray-200 py-0">
                            <h5 className="text-primary-900 px-6 py-3 font-semibold">
                                Delivery Metrics
                            </h5>

                            <div className="divide-y divide-gray-200">
                                <div className="grid grid-cols-2 gap-4 bg-gray-100 px-6 py-2 text-sm font-medium text-gray-600">
                                    <span>Metric</span>
                                    <span>Value</span>
                                </div>

                                {metricDetails.map((item, index) => (
                                    <div
                                        className="grid grid-cols-2 gap-4 px-6 py-3 text-sm"
                                        key={index}
                                    >
                                        <span className="font-medium text-gray-600">
                                            {item.label}
                                        </span>
                                        <span className="text-gray-500">
                                            {item.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    )}
                </InsureData>
            </SlideOver.Content>
        </>
    );
};

export default CampaignDetails;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
