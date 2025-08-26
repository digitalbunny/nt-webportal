import { TableCell, TableRow } from "~/components/table-v2";
import type {
    TypeCampaign,
    TypeCampaignGroupSchema,
} from "~/routes/dashboard/bulk-sms/campaigns/resources";
import { ArrowUpRightIcon } from "~/components/icons";
import Highlight from "~/components/highlight";
import LinkButton from "~/components/buttons/link-button";

export type CampaignListItemProps = {
    campaign: TypeCampaign;
};

const CampaignListItem = ({ campaign }: CampaignListItemProps) => {
    const groups = campaign.groups as TypeCampaignGroupSchema[];
    const count = groups.length > 2 ? groups.length - 2 : undefined;

    return (
        <TableRow rowId={String(campaign.id)}>
            <TableCell className="font-semibold">{campaign.name}</TableCell>
            <TableCell>
                <div className="flex items-center gap-3">
                    {groups.slice(0, 2).map((group) => (
                        <Highlight
                            className="bg-secondary-100 border-0 py-1 text-xs"
                            key={group.id}
                        >
                            {group.name}
                        </Highlight>
                    ))}
                    {count && `+${count}`}
                </div>
            </TableCell>
            <TableCell className="text-neutral-500">
                {campaign.totalMessages}
            </TableCell>
            <TableCell className="text-neutral-500">
                {campaign.deliveryRate}
            </TableCell>
            <TableCell>
                <LinkButton
                    href={`/dashboard/bulk-sms/campaigns/all/${campaign.id}`}
                    intent="ghost"
                    className="bg-secondary-700/10 hover:bg-secondary-700/20 gap-1.5 border-none px-3 py-2"
                    rightIcon={<ArrowUpRightIcon className="size-4" />}
                >
                    View Report
                </LinkButton>
            </TableCell>
        </TableRow>
    );
};

export default CampaignListItem;
