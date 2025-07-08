import { PencilEditIcon, TrashIcon } from "~/components/icons";
import {
    TableCell,
    TableCellWithCheckbox,
    TableRow,
} from "~/components/table-v2";
import { ActionDropdownMenu } from "~/components/dropdown-menus";
import type { IDropdownMenu } from "~/components/dropdown-menus/common";
import type { TypeContact } from "~/routes/dashboard/bulk-sms/contacts/all/resources";
import { useDeleteContact } from "~/routes/dashboard/bulk-sms/contacts/all/delete";
import { useNavigate } from "react-router";

export type ContactColumnItemProps = {
    contact: TypeContact;
};

const ContactColumnItem = ({ contact }: ContactColumnItemProps) => {
    const navigate = useNavigate();

    const { handleDelete } = useDeleteContact();

    const actionMenus: IDropdownMenu[] = [
        {
            icon: <PencilEditIcon />,
            name: "Edit",
            onClick: () =>
                navigate(`${contact.id}/edit`, {
                    state: contact,
                }),
        },
        {
            icon: <TrashIcon />,
            name: "Delete",
            onClick: async () => await handleDelete([Number(contact.id)]),
        },
    ];

    return (
        <TableRow rowId={String(contact.id)}>
            <TableCellWithCheckbox item={contact}></TableCellWithCheckbox>
            <TableCell>{contact.names}</TableCell>
            <TableCell>{contact.email}</TableCell>
            <TableCell>{contact.number}</TableCell>
            <TableCell>{new Date(contact.created_at).toDateString()}</TableCell>
            <TableCell>
                <ActionDropdownMenu menuItems={actionMenus} />
            </TableCell>
        </TableRow>
    );
};

export default ContactColumnItem;
