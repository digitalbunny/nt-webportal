import { type ColumnHeader, createTable } from "~/components/table-v2";
import Card from "~/components/card";
import { FolderSearchIcon } from "~/components/icons";
import { useEmptyState } from "~/hooks/useEmptyState";

const columnHeaders: ColumnHeader[] = [
    { id: "date", label: "Date" },
    { id: "sent", label: "SMS Sent" },
    { id: "failed", label: "SMS Failed" },
];

const SenderIdUsageTable = createTable<{ id: number }>();

const UsageBreakDown = () => {
    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no usage history at the moment.
        This section will populate once user start to use this sender id.`,
        noDataTitle: "No Usage Available!",
        shouldShow: false,
    });

    return (
        <div className="space-y-5">
            <h4 className="font-medium">Usage Breakdown</h4>
            <Card className="overflow-hidden p-0">
                <SenderIdUsageTable data={[]} disableRowSelection={true}>
                    <SenderIdUsageTable.Header headers={columnHeaders} />
                    <SenderIdUsageTable.Body>
                        {[...Array(5)].map((_, index) => (
                            <SenderIdUsageTable.Row
                                rowId={`${index}`}
                                key={index}
                            >
                                <SenderIdUsageTable.Cell>
                                    {new Date().toDateString()}
                                </SenderIdUsageTable.Cell>
                                <SenderIdUsageTable.Cell>
                                    5,000
                                </SenderIdUsageTable.Cell>
                                <SenderIdUsageTable.Cell>
                                    321
                                </SenderIdUsageTable.Cell>
                            </SenderIdUsageTable.Row>
                        ))}
                    </SenderIdUsageTable.Body>
                </SenderIdUsageTable>
                <EmptyState />
            </Card>
        </div>
    );
};

export default UsageBreakDown;
