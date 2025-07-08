import { TableCell, TableRow } from "~/components/table-v2";
import Badge from "~/components/badge";
import type { TypeMessage } from "~/routes/dashboard/bulk-sms/history/resources";

export type HistoryListItemProps = {
    history: TypeMessage;
};

const HistoryListItem = ({ history }: HistoryListItemProps) => {
    return (
        <TableRow rowId={String(history.id)}>
            <TableCell>{history.sender_id}</TableCell>
            <TableCell>{history.recipient}</TableCell>
            <TableCell>
                <p className="line-clamp-3">{history.message}</p>
            </TableCell>
            <TableCell>{history.credits}</TableCell>
            <TableCell>
                <Badge
                    intent={history.status_id.intent}
                    className="rounded-xl py-1"
                >
                    {history.status_id.label}
                </Badge>
            </TableCell>
            <TableCell>
                {new Date(history.created_at).toLocaleDateString()}
            </TableCell>
        </TableRow>
    );
};

export default HistoryListItem;
