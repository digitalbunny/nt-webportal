import { type ColumnHeader, createTable } from "~/components/table-v2";
import Card from "~/components/card";
import { FolderSearchIcon } from "~/components/icons";
import PurchaseHistoryItem from "~/routes/admin/users/$userId/purchase-history-item";
import type { TypeOrder } from "~/routes/admin/users/$userId/resources";
import { useEmptyState } from "~/hooks/useEmptyState";

export type PurchaseHistoryProps = {
    orders: TypeOrder[];
};

const columnHeaders: ColumnHeader[] = [
    { id: "id", label: "Order" },
    { id: "quantity", label: "Quantity" },
    { id: "base_amount", label: "Amount" },
    { id: "vat_amount", label: "VAT" },
    { id: "amount", label: "Total" },
    { id: "status_id", label: "Status" },
    { id: "created_at", label: "Purchase Date" },
    { id: "actions", label: "" },
];

const Table = createTable<TypeOrder>();

const PurchaseHistory = ({ orders }: PurchaseHistoryProps) => {
    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no purchase history at the moment.
        This section will populate once user purchase sms.`,
        noDataTitle: "No Purchase History Available!",
        shouldShow: orders?.length == 0,
    });

    return (
        <div className="space-y-5">
            <h4 className="font-medium">Purchase History</h4>
            <Card className="overflow-hidden p-0">
                <Table data={orders} disableRowSelection={true}>
                    <Table.Header headers={columnHeaders} />
                    <Table.Body>
                        {(order) => <PurchaseHistoryItem order={order} />}
                    </Table.Body>
                </Table>
                <EmptyState />
            </Card>
        </div>
    );
};

export default PurchaseHistory;
