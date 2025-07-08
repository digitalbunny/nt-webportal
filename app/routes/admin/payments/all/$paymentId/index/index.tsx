import DataList, { type DataListItemProps } from "~/components/data-list";
import {
    PaymentBreakDownLoader,
    PaymentDetailLoader,
} from "~/routes/admin/payments/all/$paymentId/index/loading-elements";
import Badge from "~/components/badge";
import BasicButton from "~/components/buttons/basic-button";
import Card from "~/components/card";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import { SlideOver } from "~/components/slider-over/slide-over";
import { useGetPaymentDetails } from "~/routes/dashboard/bulk-sms/payments/$paymentId/resources";

const PaymentDetails = () => {
    const { payment, isLoading } = useGetPaymentDetails();
    const status = payment?.data.status;

    const paymentDetails: DataListItemProps[] = [
        {
            label: "Transaction ID",
            value: `${payment?.data.transaction_id}`,
        },
        {
            label: "Reference Number",
            value: `${payment?.data.reference}`,
        },
        {
            label: "Buyer",
            value: `${payment?.data.user}`,
        },
        {
            label: "Status",
            value: status ? (
                <Badge intent={status.intent} className="rounded-xl py-1">
                    {status.label}
                </Badge>
            ) : (
                ""
            ),
        },
        {
            label: "Transaction Date",
            value: new Date(payment?.data.created_at ?? "").toDateString(),
        },
        {
            label: "Payment Method",
            value: `${payment?.data.payment_method}`,
        },
        {
            label: "Phone Number",
            value: `${payment?.data.phone_number}`,
        },
    ];

    const otherDetails: DataListItemProps[] = [
        {
            label: "Price per SMS",
            value: `${payment?.data.price_per_sms}`,
        },
        {
            label: "Base Amount",
            value: payment?.data.base_amount?.toLocaleString() ?? 0,
        },
        {
            label: "Amount Paid",
            value: payment?.data.amount.toLocaleString() ?? 0,
        },
        {
            label: "VAT",
            value: "18%",
        },
        {
            label: "SMS Credit Received",
            value: `${payment?.data.quantity}`,
        },
    ];

    return (
        <>
            <SlideOver.Header className="border-b border-gray-200 pb-4">
                <h2 className="text-xl font-medium">Transaction Details</h2>
            </SlideOver.Header>
            <SlideOver.Content className="space-y-6">
                <img
                    src="/images/order-complete.png"
                    alt="order-complete"
                    className=""
                />

                <InsureData
                    data={payment}
                    loading={isLoading}
                    loadingElement={<PaymentDetailLoader />}
                >
                    <Card className="rounded-lg border-gray-200 p-4">
                        <DataList
                            horizontal={true}
                            items={paymentDetails}
                            labelClassName="text-sm font-normal"
                            valueClassName="text-sm font-medium"
                            className="space-y-5"
                        />
                    </Card>
                </InsureData>

                <InsureData
                    data={payment}
                    loading={isLoading}
                    loadingElement={<PaymentBreakDownLoader />}
                >
                    <Card className="rounded-lg border-gray-200 py-0">
                        <h5 className="text-primary-900 px-6 py-3 font-semibold">
                            Payment Breakdown
                        </h5>

                        <div className="divide-y divide-gray-200">
                            <div className="grid grid-cols-2 gap-4 bg-gray-100 px-6 py-2 text-sm font-medium text-gray-600">
                                <span>Description</span>
                                <span>Details</span>
                            </div>

                            {otherDetails.map((item, index) => (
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
                </InsureData>

                <Card className="divide-y divide-gray-200 rounded-lg border-gray-200 py-0">
                    <h5 className="text-primary-900 px-6 py-2.5 font-semibold">
                        Attachment
                    </h5>
                    <div className="space-y-3 p-5">
                        <Card className="flex items-center justify-between px-3 py-2.5">
                            <div className="flex gap-2">
                                <img
                                    src="/images/pdf-file.png"
                                    className="size-8"
                                />

                                <div className="flex flex-col text-xs">
                                    <p className="font-medium">
                                        screenshoot-receipt-232121.pdf
                                    </p>
                                    <p>500 kb</p>
                                </div>
                            </div>
                            <a
                                href=""
                                className="hover:text-secondary-500 text-[10px] underline"
                            >
                                Download
                            </a>
                        </Card>

                        <div className="grid gap-4 md:grid-cols-2">
                            <BasicButton
                                intent="ghost"
                                className="border-red-800/20 bg-red-100 text-red-600"
                            >
                                Reject
                            </BasicButton>
                            <BasicButton
                                intent="ghost"
                                className="bg-secondary-50 text-secondary-700 border-secondary-800/20"
                            >
                                Accept & Topup
                            </BasicButton>
                        </div>
                    </div>
                </Card>
            </SlideOver.Content>
        </>
    );
};

export default PaymentDetails;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
