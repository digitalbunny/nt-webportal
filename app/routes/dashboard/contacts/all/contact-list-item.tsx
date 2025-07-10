import { PencilEditIcon, TrashIcon } from "~/components/icons";
import {
    TableCell,
    TableCellWithCheckbox,
    TableRow,
} from "~/components/table-v2";
import IconButton from "~/components/buttons/icon-button";
import type { TypeContact } from "~/routes/dashboard/contacts/all/resources";
import { useDeleteContact } from "~/routes/dashboard/contacts/all/delete";
import { useNavigate } from "react-router";

export type ContactColumnItemProps = {
    contact: TypeContact;
};

const ContactColumnItem = ({ contact }: ContactColumnItemProps) => {
    const navigate = useNavigate();

    const { handleDelete } = useDeleteContact();

    return (
        <TableRow rowId={String(contact.id)}>
            <TableCellWithCheckbox item={contact}></TableCellWithCheckbox>
            <TableCell>{contact.names}</TableCell>
            <TableCell>{contact.email}</TableCell>
            <TableCell>{contact.number}</TableCell>
            <TableCell>{new Date(contact.created_at).toDateString()}</TableCell>
            <TableCell>
                <div className={"flex gap-2"}>
                    <IconButton
                        icon={<TrashIcon className={"size-4"} />}
                        onClick={() => handleDelete([Number(contact.id)])}
                    />
                    <IconButton
                        icon={<PencilEditIcon className={"size-4"} />}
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
