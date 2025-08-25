import { type ColumnHeader, createTable } from "~/components/table-v2";
import {
    type SenderIdUsageType,
    useGetSenderIdUsageList,
} from "~/routes/admin/sender-ids/all/$senderId/resources/usage";
import Card from "~/components/card";
import { FolderSearchIcon } from "~/components/icons";
import InsureData from "~/components/insure-data";
import SenderIdLoader from "~/routes/dashboard/bulk-sms/sender-ids/loading-elements";
import UsageBreakdownListItem from "~/routes/admin/sender-ids/all/$senderId/usage-breakdown-list-item";
import { useEmptyState } from "~/hooks/useEmptyState";

const columnHeaders: ColumnHeader[] = [
    { id: "date", label: "Date" },
    { id: "totalSms", label: "Total SMS" },
    { id: "pendingSms", label: "Pending SMS" },
    { id: "sentSms", label: "Sent SMS" },
    { id: "deliveredSms", label: "Delivered SMS" },
    { id: "failed", label: "Failed SMS" },
];

const Table = createTable<SenderIdUsageType>();

const UsageBreakDown = () => {
    const { senderIdUsage, isLoading } = useGetSenderIdUsageList();

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no usage history at the moment.
        This section will populate once user start to use this sender id.`,
        noDataTitle: "No Usage Available!",
        shouldShow: senderIdUsage?.data.length == 0 && !isLoading,
    });

    console.log("senderIdUsage", senderIdUsage?.data);

    return (
        <div className="space-y-5">
            <h4 className="font-medium">Usage Breakdown</h4>
            <Card className="overflow-hidden p-0">
                <Table
                    data={senderIdUsage?.data ?? []}
                    disableRowSelection={true}
                >
                    <Table.Header headers={columnHeaders} />
                    <InsureData
                        data={senderIdUsage?.data}
                        loading={isLoading}
                        loadingElement={<SenderIdLoader />}
                    >
                        <Table.Body>
                            {(senderId) => (
                                <UsageBreakdownListItem
                                    usage={senderId}
                                    key={senderId.id}
                                />
                            )}
                        </Table.Body>
                    </InsureData>
                </Table>
                <EmptyState />
            </Card>
        </div>
    );
};

export default UsageBreakDown;
