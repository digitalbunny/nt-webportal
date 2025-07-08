import { TableCell, TableRow } from "~/components/table-v2";
import type { TypeTemplate } from "~/routes/dashboard/bulk-sms/campaigns/templates/resources";

export type TemplateListItemProps = {
    template: TypeTemplate;
};

const TemplateListItem = ({ template }: TemplateListItemProps) => {
    return (
        <TableRow rowId={String(template.id)}>
            <TableCell>{template.title}</TableCell>
            <TableCell>{template.message}</TableCell>
            <TableCell>
                {new Date(template.created_at).toDateString()}
            </TableCell>
            <TableCell></TableCell>
        </TableRow>
    );
};

export default TemplateListItem;
