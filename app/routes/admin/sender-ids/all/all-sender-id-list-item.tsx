import { TableCell, TableRow } from "~/components/table-v2";
import Badge from "~/components/badge";
import BasicButton from "~/components/buttons/basic-button";
import type { TypeSenderId } from "~/routes/dashboard/bulk-sms/sender-ids/resources";
import { useNavigate } from "react-router";

export type AllSenderIdListItemProps = {
    senderId: TypeSenderId;
};

const AllSenderIdListItem = ({ senderId }: AllSenderIdListItemProps) => {
    const navigate = useNavigate();

    const handleView = () => {
        navigate(`${senderId.id}`, {
            state: senderId,
        });
    };

    return (
        <TableRow rowId={String(senderId.id)}>
            <TableCell className="w-56">{senderId.ownerId}</TableCell>
            <TableCell className="w-56">{senderId.name}</TableCell>
            <TableCell className="w-56">{senderId.description}</TableCell>
            <TableCell className="w-40">
                {new Date(senderId.createdAt).toLocaleDateString()}
            </TableCell>
            <TableCell>
                <Badge
                    intent={senderId.statusId.intent}
                    className="rounded-xl py-1"
                >
                    {senderId.statusId.label}
                </Badge>
            </TableCell>
            <TableCell>
                <BasicButton
                    onClick={() => handleView()}
                    intent="ghost"
                    className="bg-secondary-700/10 hover:bg-secondary-700/20 gap-1.5 border-none px-3 py-2"
                >
                    View
                </BasicButton>
            </TableCell>
        </TableRow>
    );
};

export default AllSenderIdListItem;
