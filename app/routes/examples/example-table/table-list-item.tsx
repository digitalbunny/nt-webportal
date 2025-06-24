import { ActionDropdownMenu } from "~/components/dropdown-menus";
import Avatar from "~/components/avatar";
import AvatarCard from "~/components/cards/avatar-card";
import Badge from "~/components/badge";
import type { ExampleTableDataType } from "~/routes/examples/example-table/example-data";
import type { FC } from "react";
import { TableCell } from "~/components/table-v2/table-cell";
import { TableCellWithCheckbox } from "~/components/table-v2/table-cell-with-checkbox";
import { TableRow } from "~/components/table-v2/table-row";

const TableListItem: FC<{ user: ExampleTableDataType }> = ({ user }) => {
    return (
        <TableRow rowId={String(user.id)}>
            <TableCellWithCheckbox item={user}></TableCellWithCheckbox>
            <TableCell>
                <AvatarCard
                    avatar={
                        <Avatar
                            url={user.profile.avatar}
                            name={user.profile.name}
                            size={36}
                        />
                    }
                    title={user.profile.name}
                    description={user.phone}
                />
            </TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>{user.phone}</TableCell>
            <TableCell>
                <div className={"items-between gap-2"}>
                    <Badge
                        intent={user.status.badgeType}
                        className={"capitalize"}
                    >
                        {String(user.status.label)}
                    </Badge>
                    <ActionDropdownMenu
                        menuItems={[
                            {
                                name: "View",
                                onClick: () => {},
                            },
                            {
                                danger: true,
                                divider: true,
                                name: "Delete",
                                onClick: () => {},
                            },
                        ]}
                    />
                </div>
            </TableCell>
        </TableRow>
    );
};

export default TableListItem;
