import { PencilEditIcon, TrashIcon } from "~/components/icons";
import {
    TableCell,
    TableCellWithCheckbox,
    TableRow,
} from "~/components/table-v2";
import IconButton from "~/components/buttons/icon-button";
import type { TypeContact } from "~/routes/dashboard/bulk-sms/contacts/all/resources";
import { useDeleteContact } from "~/routes/dashboard/bulk-sms/contacts/all/delete";
import { useNavigate } from "react-router";

export type ContactColumnItemProps = {
    contact: TypeContact;
};

const ContactColumnItem = ({ contact }: ContactColumnItemProps) => {
    const navigate = useNavigate();
    const { handleDelete } = useDeleteContact();

    return (
        <TableRow
            rowId={String(contact.id)}
            className="group hover:bg-secondary-100/10 transition-colors duration-200"
        >
            <TableCellWithCheckbox item={contact} />
            <TableCell>{contact.names}</TableCell>
            <TableCell>{contact.email}</TableCell>
            <TableCell>{contact.number}</TableCell>
            <TableCell>{new Date(contact.createdAt).toDateString()}</TableCell>
            <TableCell>
                <div className="flex gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <IconButton
                        icon={<TrashIcon className="size-4" />}
                        onClick={() => handleDelete([contact.id])}
                    />
                    <IconButton
                        icon={<PencilEditIcon className="size-4" />}
                        onClick={() =>
                            navigate(`${contact.id}/edit`, {
                                state: contact,
                            })
                        }
                    />
                </div>
            </TableCell>
        </TableRow>
    );
};

export default ContactColumnItem;
