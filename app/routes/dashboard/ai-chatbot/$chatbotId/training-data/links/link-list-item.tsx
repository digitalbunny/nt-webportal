import { LinkNewIcon, RetrainIcon, TrashIcon } from "~/components/icons";
import { TableCell, TableRow } from "~/components/table-v2";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import Badge from "~/components/badge";
import { type FC } from "react";
import IconButton from "~/components/buttons/icon-button";
import type { LinkType } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/links/resources";
import { useAlerts } from "~/providers/alerts";
import { useDeleteTrainingData } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/links/delete/$linkId";
import { useParams } from "react-router";

const LinkListItem: FC<LinkType> = (link) => {
    const { handleDelete } = useDeleteTrainingData();
    const submit = useSubmitData();
    const { confirm } = useAlerts();

    const { isBusy, headingLocation } = useNavigationState();

    const isDeleting = isBusy && headingLocation?.includes(link.id);

    const { chatbotId } = useParams();

    const handleRetrain = async () => {
        const confirmed = await confirm({
            message: "Are you sure you want to retrain this knowledge?",
            title: "Retrain Knowledge",
            type: "info",
        });
        const jsonData = {
            urls: [link.domainPath],
        };
        if (confirmed) {
            await submit(JSON.stringify(jsonData), {
                action: `/dashboard/ai-chatbot/${chatbotId}/training-data/links/retrain`,
                encType: "application/json",
                method: "POST",
            });
        }
    };

    return (
        <TableRow rowId={link.id}>
            <TableCell>{link.domainPath}</TableCell>
            <TableCell className="text-sm whitespace-nowrap text-neutral-500">
                {link.lastUpdate}
            </TableCell>
            <TableCell className="text-sm whitespace-nowrap text-neutral-500">
                {link.createdOn}
            </TableCell>
            <TableCell className="text-neutral-500">
                <Badge intent={link.status.intent}>{link.status.label}</Badge>
            </TableCell>
            <TableCell>
                <div className={"flex gap-2"}>
                    <IconButton
                        loading={isDeleting}
                        title={"Delete"}
                        className={"bg-secondary-50 p-1"}
                        icon={<TrashIcon className={"size-5 text-red-500"} />}
                        onClick={() => handleDelete(link.id)}
                    />
                    <IconButton
                        title={`Edit${link.id}`}
                        className={"bg-secondary-50 p-1"}
                        icon={<LinkNewIcon className={"size-4"} />}
                    />
                    <IconButton
                        title={"Retrain"}
                        className={"bg-secondary-50 p-1"}
                        icon={<RetrainIcon className={"size-5"} />}
                        onClick={handleRetrain}
                    />
                </div>
            </TableCell>
        </TableRow>
    );
};

export default LinkListItem;
