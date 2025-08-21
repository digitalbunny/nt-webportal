import { TableCell, TableRow } from "~/components/table-v2";
import type { SenderIdUsageType } from "~/routes/admin/sender-ids/all/$senderId/resources/usage";

export type UsageBreakdownListItemProps = {
    usage: SenderIdUsageType;
};

const UsageBreakdownListItem = ({ usage }: UsageBreakdownListItemProps) => {
    return (
        <TableRow
            rowId={String(usage.id)}
            className="group hover:bg-secondary-100/10 transition-colors duration-200"
        >
            <TableCell>{usage.date}</TableCell>
            <TableCell>{usage.totalSms}</TableCell>
            <TableCell>{usage.pendingSms}</TableCell>
            <TableCell>{usage.sentSms}</TableCell>
            <TableCell>{usage.deliveredSms}</TableCell>
            <TableCell>{usage.failedSms}</TableCell>
        </TableRow>
    );
};

export default UsageBreakdownListItem;
