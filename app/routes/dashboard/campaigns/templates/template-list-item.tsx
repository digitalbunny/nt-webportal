import { PencilEditIcon, TrashIcon } from "~/components/icons";
import { TableCell, TableRow } from "~/components/table-v2";
import IconButton from "~/components/buttons/icon-button";
import type { TypeTemplate } from "~/routes/dashboard/campaigns/templates/resources";
import { useDeleteTemplate } from "./$templateId/delete";

import { useNavigate } from "react-router";

export type TemplateListItemProps = {
    template: TypeTemplate;
};

const TemplateListItem = ({ template }: TemplateListItemProps) => {
    const navigate = useNavigate();
    const { handleDelete } = useDeleteTemplate();

    return (
        <TableRow
            rowId={String(template.id)}
            className="hover:bg-secondary-100/10 transition-colors duration-200"
        >
            <TableCell>{template.title}</TableCell>
            <TableCell className="max-w-xs truncate">
                {template.message}
            </TableCell>
            <TableCell>
                {new Date(template.created_at).toDateString()}
            </TableCell>
            <TableCell>
                <div className="flex justify-end gap-2">
                    <IconButton
                        icon={<TrashIcon className={"size-4"} />}
                        onClick={() => handleDelete(Number(template.id))}
                    />
                    <IconButton
                        icon={<PencilEditIcon className="size-4" />}
                        onClick={() =>
                            navigate(`${template.id}/edit`, {
                                state: template,
                            })
                        }
                    />
                </div>
            </TableCell>
        </TableRow>
    );
};

export default TemplateListItem;
