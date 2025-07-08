import { type ColumnHeader, createTable } from "~/components/table-v2";
import {
    type TypePayment,
    useGetPaymentList,
} from "~/routes/admin/payments/all/resources";
import Card from "~/components/card";
import { FolderSearchIcon } from "~/components/icons";
import InsureData from "~/components/insure-data";
import { Outlet } from "react-router";
import PageHeader from "~/components/page-header";
import Pagination from "~/components/pagination";
import PaymentColumnItem from "~/routes/admin/payments/all/payment-list-item";
import PaymentLoader from "~/routes/admin/payments/all/loading-elements";
import SearchBox from "~/components/search-box";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useSearchParamsState } from "r3-utils/hooks";

const columnHeaders: ColumnHeader[] = [
    { id: "reference", label: "Reference" },
    { id: "created_at", label: "Created" },
    { id: "quantity", label: "SMS Volume" },
    { id: "amount", label: "Amount Paid (TZS)" },
    { id: "status", label: "Status" },
    { id: "actions", label: "" },
];

const Table = createTable<TypePayment>();

const AllPayments = () => {
    const [searchParams] = useSearchParamsState();

    const { payments, isLoading } = useGetPaymentList({
        ...searchParams,
    });

    const totalRecords = payments?.pagination.total ?? 0;

    const EmptyState = useEmptyState({
        illustration: <FolderSearchIcon />,
        noDataText: `There are no payment records at the moment.
        This section will populate after user start purchasing messages.`,
        noDataTitle: "No Payments Available!",
        shouldShow: totalRecords == 0 && !isLoading,
    });

    return (
        <div className="space-y-8">
            <Outlet />

            <PageHeader
                title={"Payment History"}
                description={
                    "Detailed records of all past payments and transaction statuses"
                }
            />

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

                <Pagination totalCount={totalRecords} pageSize={10} />
            </Card>
        </div>
    );
};

export default AllPayments;
