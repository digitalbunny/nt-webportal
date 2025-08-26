import { type ColumnHeader, createTable } from "~/components/table-v2";
import Card from "~/components/card";
import { FolderSearchIcon } from "~/components/icons";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import { Outlet } from "react-router";
import PageHeader from "~/components/page-header";
import Pagination from "~/components/pagination";
import PaymentColumnItem from "~/routes/dashboard/bulk-sms/payments/payment-list-item";
import PaymentLoader from "~/routes/dashboard/bulk-sms/payments/loading-elements";
import SearchBox from "~/components/search-box";
import type { TypePayment } from "~/routes/dashboard/bulk-sms/payments/resources";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useGetPaymentList } from "~/routes/dashboard/bulk-sms/payments/resources";
import { useSearchParamsState } from "r3-utils/hooks";

const columnHeaders: ColumnHeader[] = [
    { id: "reference", label: "Reference" },
    { id: "quantity", label: "SMS Volume" },
    { id: "amount", label: "Amount Paid (TZS)" },
    { id: "status", label: "Status" },
    { id: "createdAt", label: "Created" },
    { id: "actions", label: "" },
];

const Table = createTable<TypePayment>();

const Payments = () => {
    const [searchParams] = useSearchParamsState();

    const { payments, isLoading } = useGetPaymentList({
        ...searchParams,
    });

    // const totalRecords = payments?.pagination.total ?? 0;

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no payment records at the moment. 
        This section will populate after purchasing bulk messages.`,
        noDataTitle: "No Payments Available!",
        shouldShow: payments?.data.length == 0 && !isLoading,
    });

    return (
        <div className="space-y-8 p-8">
            <Outlet />

            <PageHeader
                title="Payment History"
                description={`Track your SMS purchase, stay updated on your transactions`}
            ></PageHeader>

            <Card className="space-y-4">
                <div className="flex flex-wrap justify-between gap-4 px-5">
                    <SearchBox />
                </div>

                <Table data={payments?.data ?? []} disableRowSelection={true}>
                    <Table.Header headers={columnHeaders} />
                    <InsureData
                        data={payments?.data}
                        loading={isLoading}
                        loadingElement={<PaymentLoader />}
                    >
                        <Table.Body>
                            {(payment) => (
                                <PaymentColumnItem payment={payment} />
                            )}
                        </Table.Body>
                    </InsureData>
                </Table>
                <EmptyState />

                <Pagination
                    totalPages={payments?.pagination.totalPages ?? 1}
                    currentPage={payments?.pagination.currentPage ?? 1}
                />
            </Card>
        </div>
    );
};

export default Payments;

export const ErrorBoundary = () => {
    return (
        <GeneralErrorBoundary
            className={"h-auto w-full rounded-xl px-10 py-4"}
        />
    );
};
