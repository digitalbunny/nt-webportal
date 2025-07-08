import { type ColumnHeader, createTable } from "~/components/table-v2";
import {
    type TypeSenderId,
    useGetSenderIdList,
} from "~/routes/dashboard/bulk-sms/sender-ids/resources";
import Card from "~/components/card";
import { FolderSearchIcon } from "~/components/icons";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import { Outlet } from "react-router";
import PageHeader from "~/components/page-header";
import SearchBox from "~/components/search-box";
import SenderIdListItem from "~/routes/admin/sender-ids/all/all-sender-id-list-item";
import SenderIdLoader from "~/routes/dashboard/bulk-sms/sender-ids/loading-elements";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useSearchParamsState } from "r3-utils/hooks";

const columnHeaders: ColumnHeader[] = [
    { id: "name", label: "Name" },
    { id: "purpose", label: "Purpose" },
    { id: "created_at", label: "Requested Date" },
    { id: "purpose", label: "Comment" },
    { id: "status_id", label: "Status" },
    { id: "actions", label: "" },
];

const SenderIdTable = createTable<TypeSenderId>();

const SenderIds = () => {
    const [searchParams] = useSearchParamsState();

    const { senderIds, isLoading } = useGetSenderIdList({ ...searchParams });

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no sender ids at the moment.
        This area will populate once users start to request sender ids.`,
        noDataTitle: "No Sender IDs Available!",
        shouldShow: senderIds?.data.length == 0 && !isLoading,
    });

    return (
        <div className="space-y-8">
            <Outlet />

            <PageHeader
                title="Sender ID List"
                description={`List of all approved, pending and rejected sender ids`}
            />

            <Card className="space-y-4">
                <div className="flex flex-wrap justify-between gap-4 px-5">
                    <SearchBox />
                </div>

                <SenderIdTable
                    data={senderIds?.data ?? []}
                    disableRowSelection={true}
                >
                    <SenderIdTable.Header headers={columnHeaders} />
                    <InsureData
                        data={senderIds?.data}
                        loading={isLoading}
                        loadingElement={<SenderIdLoader />}
                    >
                        <SenderIdTable.Body>
                            {(senderId) => (
                                <SenderIdListItem
                                    senderId={senderId}
                                    key={senderId.id}
                                />
                            )}
                        </SenderIdTable.Body>
                    </InsureData>
                </SenderIdTable>
                <EmptyState />
            </Card>
        </div>
    );
};

export default SenderIds;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
