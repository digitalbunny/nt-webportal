import { EyeIcon, PencilEditIcon } from "~/components/icons";
import { TableCell, TableRow } from "~/components/table-v2";
import { ActionDropdownMenu } from "~/components/dropdown-menus";
import type { IDropdownMenu } from "~/components/dropdown-menus/common";
import type { TypeContactGroup } from "~/routes/dashboard/bulk-sms/contacts/groups/resources";
import { useNavigate } from "react-router";

export type GroupItemProps = {
    group: TypeContactGroup;
};

const GroupColumnItem = ({ group }: GroupItemProps) => {
    const navigate = useNavigate();
    // const { handleDelete } = useDeleteContact();

    const actionMenus: IDropdownMenu[] = [
        {
            icon: <EyeIcon />,
            name: "View",
            onClick: () => navigate(`${group.id}`),
        },
        {
            icon: <PencilEditIcon />,
            name: "Edit",
            onClick: () =>
                navigate(`${group.id}/edit`, {
                    state: group,
                }),
        },
        // {
        //     name: "Delete",
        //     icon: <TrashIcon />,
        //     onClick: () => handleDelete(Number(group.id)),
        // },
    ];

    return (
        <TableRow rowId={String(group.id)}>
            <TableCell>{group.name}</TableCell>
            <TableCell>{group.contacts_count}</TableCell>
            <TableCell className="w-72">{group.description}</TableCell>
            <TableCell>{new Date(group.created_at).toDateString()}</TableCell>
            <TableCell>
                <ActionDropdownMenu menuItems={actionMenus} />
            </TableCell>
        </TableRow>
    );
};

export default GroupColumnItem;
