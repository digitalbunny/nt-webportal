import React, { type FC } from "react";
import { TableCell, TableRow } from "~/components/table-v2";
import type { ApiTokenType } from "~/routes/dashboard/api/resources";

const ApiListItem: FC<ApiTokenType> = (apiToken) => {
    return (
        <TableRow rowId={String(apiToken.id)}>
            <TableCell>{apiToken.name}</TableCell>
            <TableCell>
                {new Date(apiToken.createdAt).toLocaleDateString()}
            </TableCell>
            <TableCell>
                {new Date(apiToken.lastUsed).toLocaleDateString()}
            </TableCell>
            <TableCell>{apiToken.createdBy}</TableCell>
            <TableCell></TableCell>
        </TableRow>
    );
};

export default ApiListItem;
