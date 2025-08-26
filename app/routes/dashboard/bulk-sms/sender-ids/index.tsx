import { type ColumnHeader, createTable } from "~/components/table-v2";
import {
    type TypeSenderId,
    useGetSenderIdList,
} from "~/routes/dashboard/bulk-sms/sender-ids/resources";
import Card from "~/components/card";
import { FolderSearchIcon } from "~/components/icons";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import LinkButton from "~/components/buttons/link-button";
import { Outlet } from "react-router";
import PageHeader from "~/components/page-header";
import Pagination from "~/components/pagination";
import SearchBox from "~/components/search-box";
import SenderIdListItem from "~/routes/dashboard/bulk-sms/sender-ids/sender-id-list-item";
import SenderIdLoader from "~/routes/dashboard/bulk-sms/sender-ids/loading-elements";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useSearchParamsState } from "r3-utils/hooks";

const columnHeaders: ColumnHeader[] = [
    { id: "id", label: "ID" },
    { id: "name", label: "Name" },
    { id: "description", label: "Purpose" },
    { id: "createdAt", label: "Requested Date" },
    { id: "purpose", label: "Comment" },
    { id: "statusId", label: "Status" },
    { id: "actions", label: "" },
];

const Table = createTable<TypeSenderId>();

const SenderIds = () => {
    const [searchParams] = useSearchParamsState();

    const { senderIds, isLoading } = useGetSenderIdList({ ...searchParams });

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no sender ids at the moment.
        To populate this section please click the create new sender id button
        to add sender id.`,
        noDataTitle: "No Sender IDs Available!",
        shouldShow: senderIds?.data.length == 0 && !isLoading,
    });

    return (
        <div className="space-y-8 p-8">
            <Outlet />
            <PageHeader
                title="Your Sender ID's"
                description={`Below is a list of your submitted Sender ID requests.
                You can track their status and review sample messages associated
                with each.`}
            >
                <LinkButton href={"new"} intent="primary">
                    Request New Sender ID
                </LinkButton>
            </PageHeader>

            <Card className="space-y-4">
                <div className="flex flex-wrap justify-between gap-4 px-5">
                    <SearchBox />
                </div>

                <Table data={senderIds?.data ?? []} disableRowSelection={true}>
                    <Table.Header headers={columnHeaders} />
                    <InsureData
                        data={senderIds?.data}
                        loading={isLoading}
                        loadingElement={<SenderIdLoader />}
                    >
                        <Table.Body>
                            {(senderId) => (
                                <SenderIdListItem
                                    senderId={senderId}
                                    key={senderId.id}
                                />
                            )}
                        </Table.Body>
                    </InsureData>
                </Table>
                <EmptyState />
                <Pagination
                    totalPages={senderIds?.pagination.totalPages ?? 1}
                    currentPage={senderIds?.pagination.currentPage ?? 1}
                />
            </Card>
        </div>
    );
};

export default SenderIds;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
