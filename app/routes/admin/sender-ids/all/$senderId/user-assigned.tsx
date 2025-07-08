import { type ColumnHeader, createTable } from "~/components/table-v2";
import Card from "~/components/card";
import { FolderSearchIcon } from "~/components/icons";
import LinkButton from "~/components/buttons/link-button";
import { useEmptyState } from "~/hooks/useEmptyState";

const columnHeaders: ColumnHeader[] = [
    { id: "date", label: "Date of Assignment" },
    { id: "user", label: "Assigned User" },
    { id: "used", label: "Time Used" },
];

const SenderIdAssignedTable = createTable<{ id: number }>();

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
            <div className="flex items-center justify-between">
                <h4 className="font-medium">Users Assigned</h4>

                <LinkButton href="" intent="primary">
                    Assign User
                </LinkButton>
            </div>
            <Card className="overflow-hidden p-0">
                <SenderIdAssignedTable data={[]} disableRowSelection={true}>
                    <SenderIdAssignedTable.Header headers={columnHeaders} />
                    <SenderIdAssignedTable.Body>
                        {[...Array(3)].map((_, index) => (
                            <SenderIdAssignedTable.Row
                                rowId={`${index}`}
                                key={index}
                            >
                                <SenderIdAssignedTable.Cell>
                                    {new Date().toDateString()}
                                </SenderIdAssignedTable.Cell>
                                <SenderIdAssignedTable.Cell>
                                    Jumanne Mgisha
                                </SenderIdAssignedTable.Cell>
                                <SenderIdAssignedTable.Cell>
                                    5
                                </SenderIdAssignedTable.Cell>
                            </SenderIdAssignedTable.Row>
                        ))}
                    </SenderIdAssignedTable.Body>
                </SenderIdAssignedTable>
                <EmptyState />
            </Card>
        </div>
    );
};

export default UsageBreakDown;
