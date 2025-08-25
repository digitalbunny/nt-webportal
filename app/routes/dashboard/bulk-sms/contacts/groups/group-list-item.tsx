import { EyeIcon, PencilEditIcon, TrashIcon } from "~/components/icons";
import { TableCell, TableRow } from "~/components/table-v2";
import IconButton from "~/components/buttons/icon-button";
import type { TypeContactGroup } from "~/routes/dashboard/bulk-sms/contacts/groups/resources";
import { useDeleteGroup } from "~/routes/dashboard/bulk-sms/contacts/groups/delete";
import { useNavigate } from "react-router";

export type GroupItemProps = {
    group: TypeContactGroup;
};

const GroupColumnItem = ({ group }: GroupItemProps) => {
    const navigate = useNavigate();
    const { handleDelete } = useDeleteGroup();

    return (
        <TableRow
            rowId={String(group.id)}
            className="group hover:bg-secondary-100/10 transition-colors duration-200"
        >
            <TableCell>{group.name}</TableCell>
            <TableCell>{group.contactCount}</TableCell>
            <TableCell className="w-72">{group.description}</TableCell>
            <TableCell>{new Date(group.createdAt).toDateString()}</TableCell>
            <TableCell>
                <div className="flex gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <IconButton
                        icon={<EyeIcon className={"size-4"} />}
                        onClick={() => navigate(`${group.id}`)}
                    />
                    <IconButton
                        icon={<PencilEditIcon className={"size-4"} />}
                        onClick={() =>
                            navigate(`${group.id}/edit`, {
                                state: group,
                            })
                        }
                    />
                    <IconButton
                        icon={<TrashIcon className="size-4" />}
                        onClick={() => handleDelete([group.id])}
                    />
                </div>
            </TableCell>
        </TableRow>
    );
};

export default GroupColumnItem;
