import { DownloadIcon, RetrainIcon, TrashIcon } from "~/components/icons";
import { TableCell, TableRow } from "~/components/table-v2";
import Badge from "~/components/badge";
import { type FC } from "react";
import IconButton from "~/components/buttons/icon-button";

import { useDeleteTrainingData } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/documents/delete/$documentId";
import type { WBCampaignType } from "~/routes/dashboard/whatsapp-business/$businessId/campaigns/resources";

const CampaignListItem: FC<WBCampaignType> = (campaign) => {
    const { handleDelete, isDeletingKnowledge } = useDeleteTrainingData();

    return (
        <TableRow rowId={String(campaign.id)}>
            <TableCell>{campaign.title}</TableCell>
            <TableCell className="text-neutral-500">
                {campaign.createdAt}
            </TableCell>
            <TableCell className="text-neutral-500">
                <Badge intent={"info"}>Pending</Badge>
            </TableCell>
            <TableCell>
                <div className={"flex gap-2"}>
                    <IconButton
                        loading={isDeletingKnowledge}
                        title={"Delete"}
                        className={"bg-secondary-50 p-1 text-red-500"}
                        onClick={() => handleDelete(String(campaign.id))}
                        icon={<TrashIcon className={"size-5"} />}
                    />
                    <IconButton
                        title={"Download"}
                        className={"bg-secondary-50 p-1"}
                        icon={<DownloadIcon className={"size-5"} />}
                    />
                    <IconButton
                        title={"Retrain"}
                        className={"bg-secondary-50 p-1"}
                        icon={<RetrainIcon className={"size-5"} />}
                    />
                </div>
            </TableCell>
        </TableRow>
    );
};

export default CampaignListItem;
