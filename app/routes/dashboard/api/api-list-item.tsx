import { TableCell, TableRow } from "~/components/table-v2";
import type { ApiTokenType } from "~/routes/dashboard/api/resources";
import { type FC } from "react";
import IconButton from "~/components/buttons/icon-button";
import { TrashIcon } from "@heroicons/react/24/outline";
import { useDeleteAPIKey } from "~/routes/dashboard/api/$apiKey/delete";
import { useNavigationState } from "r3-utils/hooks";

const ApiListItem: FC<ApiTokenType> = (apiToken) => {
    const { handleDelete } = useDeleteAPIKey();
    const { isBusy } = useNavigationState();
    return (
        <TableRow
            rowId={apiToken.id}
            className="group hover:bg-secondary-100/10 transition-colors duration-200"
        >
            <TableCell>{apiToken.name}</TableCell>
            <TableCell>
                {new Date(apiToken.createdAt).toLocaleDateString()}
            </TableCell>
            <TableCell>
                {new Date(apiToken.updatedAt).toLocaleDateString()}
            </TableCell>
            <TableCell>
                <div className="flex gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <IconButton
                        icon={<TrashIcon className={"size-4 text-red-600"} />}
                        onClick={() => handleDelete(apiToken.id)}
                        loading={isBusy}
                    />
                </div>
            </TableCell>
        </TableRow>
    );
};

export default ApiListItem;
