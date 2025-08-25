import { AccessTypeEnum, SystemStatusEnum } from "~/constants";
import { PencilEditIcon, TrashIcon } from "~/components/icons";
import { TableCell, TableRow } from "~/components/table-v2";
import Badge from "~/components/badge";
import IconButton from "~/components/buttons/icon-button";
import type { TypeSenderId } from "~/routes/dashboard/bulk-sms/sender-ids/resources";
import { useAppContext } from "~/providers/app-provider";
import { useDeleteSenderId } from "~/routes/dashboard/bulk-sms/sender-ids/$senderId/delete";
import { useNavigate } from "react-router";

export type SenderIdListItemProps = {
    senderId: TypeSenderId;
};

const SenderIdListItem = ({ senderId }: SenderIdListItemProps) => {
    const navigate = useNavigate();
    const { authUser } = useAppContext();
    const { handleDelete } = useDeleteSenderId();

    const getComment = () => {
        if (senderId.statusId.value == SystemStatusEnum.PENDING) {
            return `Your Sender ID request is in process. 
            You'll be notified once it's ready.`;
        } else if (senderId.statusId.value == SystemStatusEnum.REJECTED) {
            return "Sorry selected Sender ID has been rejected";
        }
        return "Sender ID approved";
    };

    const canShowActionDropdown =
        (senderId.access.value === AccessTypeEnum.PUBLIC &&
            authUser?.roleId === 1) ||
        senderId.access.value === AccessTypeEnum.PRIVATE;

    return (
        <TableRow
            rowId={String(senderId.id)}
            className="group hover:bg-secondary-100/10 transition-colors duration-200"
        >
            <TableCell className="w-56">{senderId.id}</TableCell>
            <TableCell className="w-56">{senderId.name}</TableCell>
            <TableCell className="w-56">{senderId.description}</TableCell>
            <TableCell className="w-40">
                {new Date(senderId.createdAt).toLocaleDateString()}
            </TableCell>
            <TableCell>
                <div className="line-clamp-2">{getComment()}</div>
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
                {canShowActionDropdown && (
                    <div className="flex gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <IconButton
                            icon={<TrashIcon className={"size-4"} />}
                            onClick={() => handleDelete(Number(senderId.id))}
                        />
                        {senderId.statusId.value ==
                            SystemStatusEnum.PENDING && (
                            <IconButton
                                icon={<PencilEditIcon className={"size-4"} />}
                                onClick={() =>
                                    navigate(`${senderId.id}/edit`, {
                                        state: senderId,
                                    })
                                }
                            />
                        )}
                    </div>
                )}
            </TableCell>
        </TableRow>
    );
};

export default SenderIdListItem;
