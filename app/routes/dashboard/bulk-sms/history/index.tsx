import { type ColumnHeader, createTable } from "~/components/table-v2";
import {
    type SmsHistoryOptions,
    useGetSmsHistory,
} from "~/routes/dashboard/bulk-sms/history/resources";
import Card from "~/components/card";
import dayjs from "dayjs";
import { FolderSearchIcon } from "~/components/icons";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import HistoryListItem from "~/routes/dashboard/bulk-sms/history/history-list-item";
import HistoryLoader from "~/routes/dashboard/bulk-sms/history/loading-elements";
import InsureData from "~/components/insure-data";
import { Outlet } from "react-router";
import PageHeader from "~/components/page-header";
import Pagination from "~/components/pagination";
import SearchBox from "~/components/search-box";
import type { TypeMessage } from "~/routes/dashboard/bulk-sms/history/resources";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useSearchParamsState } from "r3-utils/hooks";

const columnHeaders: ColumnHeader[] = [
    { id: "sender_id", label: "Sender ID" },
    { id: "recipient", label: "Receipient" },
    { id: "message", label: "Message" },
    { id: "credits", label: "Credit" },
    { id: "statusId", label: "Status" },
    { id: "createdAt", label: "Created" },
    { id: "actions", label: "" },
];

const Table = createTable<TypeMessage>();

const History = () => {
    const [searchParams] = useSearchParamsState<SmsHistoryOptions>();

    const { smsHistory, isLoading } = useGetSmsHistory({
        endDate: dayjs().startOf("month").format("YYYY-MM-DD"),
        page: searchParams.page,
        q: searchParams.q,
        startDate: dayjs().endOf("month").format("YYYY-MM-DD"),
    });

    // const totalRecords = smsHistory?.data.outgoings.total ?? 0;

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no messages at the moment.
        This section will populate after sending messages.`,
        noDataTitle: "No Messages Available!",
        shouldShow: smsHistory?.data.outgoings.data.length == 0 && !isLoading,
    });

    return (
        <div className="space-y-8 p-8">
            <Outlet />

            <PageHeader
                title="SMS History"
                description={`Below is a list of your sent messages. You can
                track their status to see delivered, sent and failed messages`}
            ></PageHeader>

            <Card className="space-y-4">
                <div className="flex flex-wrap justify-between gap-4 px-5">
                    <SearchBox />
                </div>

                <Table
                    data={smsHistory?.data.outgoings.data ?? []}
                    disableRowSelection={true}
                >
                    <Table.Header headers={columnHeaders} />
                    <InsureData
                        data={smsHistory?.data.outgoings.data}
                        loading={isLoading}
                        loadingElement={<HistoryLoader />}
                    >
                        <Table.Body>
                            {(history) => <HistoryListItem history={history} />}
                        </Table.Body>
                    </InsureData>
                </Table>

                <EmptyState />

                <Pagination
                    totalPages={
                        smsHistory?.data.outgoings.pagination.totalPages ?? 1
                    }
                    currentPage={
                        smsHistory?.data.outgoings.pagination.currentPage ?? 1
                    }
                />
            </Card>
        </div>
    );
};

export default History;

export const ErrorBoundary = () => {
    return (
        <GeneralErrorBoundary
            className={"h-auto w-full rounded-xl px-10 py-4"}
        />
    );
};
