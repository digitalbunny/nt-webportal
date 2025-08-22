import { TableCell, TableRow } from "~/components/table-v2";
import Badge from "~/components/badge";
import type { TypeOrder } from "~/routes/admin/users/$userId/resources";

type PurchaseHistoryItemProps = {
    order: TypeOrder;
};

const PurchaseHistoryItem = ({ order }: PurchaseHistoryItemProps) => {
    return (
        <TableRow rowId={String(order.id)}>
            <TableCell>{order.id}</TableCell>
            <TableCell>{order.quantity.toLocaleString()}</TableCell>
            <TableCell>
                {order.base_amount?.toLocaleString() ?? "N/A"}
            </TableCell>
            <TableCell>{order.vat_amount?.toLocaleString() ?? "N/A"}</TableCell>
            <TableCell>{order.amount.toLocaleString()}</TableCell>
            <TableCell>
                <Badge intent={order.statusId.intent}>
                    {order.statusId.label}
                </Badge>
            </TableCell>
            <TableCell>
                {new Date(order.createdAt).toLocaleDateString()}
            </TableCell>
        </TableRow>
    );
};

export default PurchaseHistoryItem;
