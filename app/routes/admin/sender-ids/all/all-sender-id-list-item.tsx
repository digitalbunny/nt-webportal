import { TableCell, TableRow } from "~/components/table-v2";
import Badge from "~/components/badge";
import LinkButton from "~/components/buttons/link-button";
import type { TypeSenderId } from "~/routes/dashboard/bulk-sms/sender-ids/resources";

export type AllSenderIdListItemProps = {
    senderId: TypeSenderId;
};

const AllSenderIdListItem = ({ senderId }: AllSenderIdListItemProps) => {
    return (
        <TableRow rowId={String(senderId.id)}>
            <TableCell className="w-56">{senderId.user_id}</TableCell>
            <TableCell className="w-56">{senderId.name}</TableCell>
            <TableCell className="w-56">{senderId.purpose}</TableCell>
            <TableCell className="w-40">
                {new Date(senderId.created_at).toLocaleDateString()}
            </TableCell>
            <TableCell>
                <Badge
                    intent={senderId.status_id.intent}
                    className="rounded-xl py-1"
                >
                    {senderId.status_id.label}
                </Badge>
            </TableCell>
            <TableCell>
                <LinkButton
                    href={`/admin/sender-ids/all/${senderId.id}`}
                    intent="ghost"
                    className="bg-secondary-700/10 hover:bg-secondary-700/20 gap-1.5 border-none px-3 py-2"
                >
                    View
                </LinkButton>
            </TableCell>
        </TableRow>
    );
};

export default AllSenderIdListItem;
