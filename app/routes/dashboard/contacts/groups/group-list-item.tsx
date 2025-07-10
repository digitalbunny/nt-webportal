import { EyeIcon, PencilEditIcon } from "~/components/icons";
import { TableCell, TableRow } from "~/components/table-v2";
import IconButton from "~/components/buttons/icon-button";
import type { TypeContactGroup } from "~/routes/dashboard/contacts/groups/resources";
import { useNavigate } from "react-router";

export type GroupItemProps = {
    group: TypeContactGroup;
};

const GroupColumnItem = ({ group }: GroupItemProps) => {
    const navigate = useNavigate();
    // const { handleDelete } = useDeleteContact();

    return (
        <TableRow rowId={String(group.id)}>
            <TableCell>{group.name}</TableCell>
            <TableCell>{group.contacts_count}</TableCell>
            <TableCell className="w-72">{group.description}</TableCell>
            <TableCell>{new Date(group.created_at).toDateString()}</TableCell>
            <TableCell>
                <div className={"flex gap-2"}>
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
                </div>
            </TableCell>
        </TableRow>
    );
};

export default GroupColumnItem;
