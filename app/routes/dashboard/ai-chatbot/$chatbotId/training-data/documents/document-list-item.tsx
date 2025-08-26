import { DownloadIcon, RetrainIcon, TrashIcon } from "~/components/icons";
import React, { type FC } from "react";
import { TableCell, TableRow } from "~/components/table-v2";
import Badge from "~/components/badge";
import type { DocumentType } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/documents/resources";
import IconButton from "~/components/buttons/icon-button";

import { useDeleteTrainingData } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/documents/delete/$documentId";

const DocumentListItem: FC<DocumentType> = (document) => {
    const { handleDelete, isDeletingKnowledge } = useDeleteTrainingData();

    return (
        <TableRow rowId={document.id}>
            <TableCell className={"max-w-[250px] truncate overflow-ellipsis"}>
                {document.fileName}
            </TableCell>
            <TableCell className="text-xs whitespace-nowrap text-neutral-500">
                {document.createdOn}
            </TableCell>
            <TableCell className={"text-xs whitespace-nowrap text-neutral-500"}>
                {document.lastUpdate}
            </TableCell>
            <TableCell className="text-neutral-500">
                <Badge intent={document.status.intent}>
                    {document.status.label}
                </Badge>
            </TableCell>
            <TableCell>
                <div className={"flex gap-2"}>
                    <IconButton
                        loading={isDeletingKnowledge}
                        title={"Delete"}
                        className={"bg-secondary-50 p-1 text-red-500"}
                        onClick={() => handleDelete(document.id)}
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

export default DocumentListItem;
