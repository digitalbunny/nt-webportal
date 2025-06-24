import { TableCell, TableRow } from "~/components/table-v2";
import { UserTypeEnum, UserTypeMap } from "~/constants";
import Badge from "~/components/badge";
import { Link } from "react-router";
import type { UserType } from "~/api/auth/schemas";

export type UserListItemProps = {
    user: UserType;
};

const UserListItem = ({ user }: UserListItemProps) => {
    const userType = UserTypeMap[user.role_id as UserTypeEnum];

    return (
        <TableRow rowId={String(user.id)}>
            <TableCell className="w-56">
                <Link
                    to={`/admin/users/${user.id}`}
                    className="text-secondary-500 font-medium"
                >
                    {user.first_name} {user.last_name}
                </Link>
            </TableCell>
            <TableCell className="w-40 font-semibold">{userType}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>{user.phone}</TableCell>
            <TableCell>
                <Badge
                    intent={user.status_id.intent}
                    className="rounded-xl py-1"
                >
                    {user.status_id.label}
                </Badge>
            </TableCell>
            <TableCell className="w-40">
                {new Date(user.created_at).toLocaleDateString()}
            </TableCell>
        </TableRow>
    );
};

export default UserListItem;
