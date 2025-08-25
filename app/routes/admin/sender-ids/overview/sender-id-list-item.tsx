import { TableCell, TableRow } from "~/components/table-v2";
import BasicButton from "~/components/buttons/basic-button";
import type { TypeSenderId } from "~/routes/dashboard/bulk-sms/sender-ids/resources";
import { useNavigate } from "react-router";

export type SenderIdListItemProps = {
    senderId: TypeSenderId;
};

const SenderIdListItem = ({ senderId }: SenderIdListItemProps) => {
    const navigate = useNavigate();

    const handleView = () => {
        navigate(`${senderId.id}`, {
            state: senderId,
        });
    };

    return (
        <TableRow rowId={String(senderId.id)}>
            <TableCell>{senderId.ownerId}</TableCell>
            <TableCell>{senderId.name}</TableCell>
            <TableCell className="w-56">{senderId.description}</TableCell>
            <TableCell className="w-40">
                {new Date(senderId.createdAt).toLocaleDateString()}
            </TableCell>
            <TableCell>
                <BasicButton
                    intent="ghost"
                    className="bg-secondary-700/10 hover:bg-secondary-700/20 gap-1.5 border-none px-3 py-2"
                    onClick={handleView}
                >
                    View
                </BasicButton>
            </TableCell>
        </TableRow>
    );
};

export default SenderIdListItem;
