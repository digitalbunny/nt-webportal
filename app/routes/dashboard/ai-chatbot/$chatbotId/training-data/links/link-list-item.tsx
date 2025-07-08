import { LinkNewIcon, RetrainIcon, TrashIcon } from "~/components/icons";
import React, { type FC } from "react";
import { TableCell, TableRow } from "~/components/table-v2";
import Badge from "~/components/badge";
import IconButton from "~/components/buttons/icon-button";
import type { LinkType } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/links/resources";
import { useDeleteTrainingData } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/delete";

const LinkListItem: FC<LinkType> = (link) => {
    const { handleDelete } = useDeleteTrainingData();

    return (
        <TableRow rowId={link.id}>
            <TableCell>{link.domainPath}</TableCell>
            <TableCell className="text-neutral-500">
                {link.lastUpdate}
            </TableCell>
            <TableCell className="text-neutral-500">{link.createdOn}</TableCell>
            <TableCell className="text-neutral-500">
                <Badge intent={"success"}>{link.status}</Badge>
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
                    />
                </div>
            </TableCell>
        </TableRow>
    );
};

export default LinkListItem;
