import { LinkNewIcon, RetrainIcon, TrashIcon } from "~/components/icons";
import React, { type FC } from "react";
import { TableCell, TableRow } from "~/components/table-v2";
import Badge from "~/components/badge";
import IconButton from "~/components/buttons/icon-button";
import type { LinkType } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/links/resources";
import { useDeleteTrainingData } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/links/delete";
import { useParams } from "react-router";
import { useSubmitData } from "r3-utils/hooks";

const LinkListItem: FC<LinkType> = (link) => {
    const { handleDelete } = useDeleteTrainingData();
    const submit = useSubmitData();

    const { chatbotId } = useParams();

    const handleRetrain = () => {
        const jsonData = {
            urls: [link.domainPath],
        };

        submit(JSON.stringify(jsonData), {
            action: `/dashboard/ai-chatbot/${chatbotId}/training-data/links/retrain`,
            encType: "application/json",
            method: "POST",
        });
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
                        className={"bg-secondary-50 p-1"}
                        icon={<TrashIcon className={"size-5 text-red-500"} />}
                        onClick={() => handleDelete(link.id)}
                    />
                    <IconButton
                        className={"bg-secondary-50 p-1"}
                        icon={<LinkNewIcon className={"size-4"} />}
                    />
                    <IconButton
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
