import { PencilEditIcon, TrashIcon } from "~/components/icons";
import { TableCell, TableRow } from "~/components/table-v2";
import { ActionDropdownMenu } from "~/components/dropdown-menus";
import Badge from "~/components/badge";
import type { IDropdownMenu } from "~/components/dropdown-menus/common";
import { SystemStatusEnum } from "~/constants";
import type { TypeSenderId } from "~/routes/dashboard/bulk-sms/sender-ids/resources";
import { useDeleteSenderId } from "~/routes/dashboard/bulk-sms/sender-ids/$senderId/delete";
import { useNavigate } from "react-router";

export type SenderIdListItemProps = {
    senderId: TypeSenderId;
};

const SenderIdListItem = ({ senderId }: SenderIdListItemProps) => {
    const navigate = useNavigate();

    const { handleDelete } = useDeleteSenderId();

    const getComment = () => {
        if (senderId.status_id.value == SystemStatusEnum.PENDING) {
            return `Your Sender ID request is in process.
            You'll be notified once it's ready.`;
        } else if (senderId.status_id.value == SystemStatusEnum.REJECTED) {
            return "Sorry selected Sender ID has been rejected";
        }
        return "Sender ID approved";
    };

    const getActionMenus = () => {
        const actionMenus: IDropdownMenu[] = [
            {
                icon: <TrashIcon />,
                name: "Delete",
                onClick: () => handleDelete(Number(senderId.id)),
            },
        ];

        if (senderId.status_id.value == SystemStatusEnum.PENDING) {
            actionMenus.unshift({
                icon: <PencilEditIcon />,
                name: "Edit",
                onClick: () =>
                    navigate(`${senderId.id}/edit`, {
                        state: senderId,
                    }),
            });
        }
        return actionMenus;
    };

    return (
        <TableRow rowId={String(senderId.id)}>
            <TableCell className="w-56">{senderId.name}</TableCell>
            <TableCell className="w-56">{senderId.purpose}</TableCell>
            <TableCell className="w-40">
                {new Date(senderId.created_at).toLocaleDateString()}
            </TableCell>
            <TableCell>
                <div className="line-clamp-2">{getComment()}</div>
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
                <ActionDropdownMenu menuItems={getActionMenus()} />
            </TableCell>
        </TableRow>
    );
};

export default SenderIdListItem;
