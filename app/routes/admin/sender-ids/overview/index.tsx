import { type ColumnHeader, createTable } from "~/components/table-v2";
import {
    type TypeSenderId,
    useGetSenderIdList,
} from "~/routes/dashboard/bulk-sms/sender-ids/resources";
import Card from "~/components/card";
import { FolderSearchIcon } from "~/components/icons";
import InsureData from "~/components/insure-data";
import { Outlet } from "react-router";
import PageHeader from "~/components/page-header";
import SenderIdListItem from "~/routes/admin/sender-ids/overview/sender-id-list-item";
import SenderIdOverviewStatistics from "~/routes/admin/sender-ids/overview/statistics";
import SenderIdRequestLoader from "~/routes/admin/sender-ids/overview/loading-elements";
import { SystemStatusEnum } from "~/constants";
import { useEmptyState } from "~/hooks/useEmptyState";

const columnHeaders: ColumnHeader[] = [
    { id: "user_id", label: "User/Company" },
    { id: "sender_id", label: "Requested Sender ID" },
    { id: "purpose", label: "Use Case" },
    { id: "createdAt", label: "Requested On" },
    { id: "actions", label: "" },
];

const Table = createTable<TypeSenderId>();

const SenderIdOverview = () => {
    const { senderIds, isLoading } = useGetSenderIdList({
        status: String(SystemStatusEnum.PENDING),
    });

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no sender id request at the moment.
        This section will populate once user create new sender ids.`,
        noDataTitle: "No Sender ID Request Available!",
        shouldShow: senderIds?.data.length == 0 && !isLoading,
    });

    return (
        <div className="space-y-8">
            <Outlet />

            <PageHeader
                title={"All Sender ID Overview"}
                description={
                    "Summary of all sender ids approved, rejected and requests"
                }
            />

            <SenderIdOverviewStatistics />

            <section className="space-y-5">
                <h4 className="font-medium">Sender ID Requests</h4>
                <Card className="overflow-hidden p-0">
                    <Table
                        data={senderIds?.data ?? []}
                        disableRowSelection={true}
                    >
                        <Table.Header headers={columnHeaders} />
                        <InsureData
                            data={senderIds?.data}
                            loading={isLoading}
                            loadingElement={<SenderIdRequestLoader />}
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
                </Card>
            </section>
        </div>
    );
};

export default SenderIdOverview;
