import { type ColumnHeader, createTable } from "~/components/table-v2";
import {
    UserCheckIcon,
    UserGroupIcon,
    UserMinusIcon,
} from "~/components/icons";
import Card from "~/components/card";
import { FolderSearchIcon } from "~/components/icons";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import PageHeader from "~/components/page-header";
import Pagination from "~/components/pagination";
import type { QueryOptions } from "~/types";
import SearchBox from "~/components/search-box";
import StatisticsCard from "~/components/cards/statistics-card";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useGetUserList } from "~/routes/admin/users/resources";
import UserListItem from "~/routes/admin/users/index/user-list-item";
import UsersLoader from "~/routes/admin/users/loading-elements";
import type { UserType } from "~/api/auth/schemas";
import { useSearchParamsState } from "r3-utils/hooks";

const columnHeaders: ColumnHeader[] = [
    { id: "name", label: "Customer Name" },
    { id: "role_id", label: "Type" },
    { id: "email", label: "Email Address" },
    { id: "phone", label: "Phone Number" },
    { id: "status_id", label: "Status" },
    { id: "created", label: "Registered On" },
    { id: "actions", label: "" },
];

const Table = createTable<UserType>();

const Users = () => {
    const [searchParams] = useSearchParamsState<QueryOptions>();

    const { users, isLoading } = useGetUserList({ ...searchParams });

    const totalRecords = users?.pagination.total ?? 0;

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no users at the moment.
        This area will populate once users starts to register.`,
        noDataTitle: "No Users Available!",
        shouldShow: users?.data.length == 0 && !isLoading,
    });

    const overviewInfo = [
        {
            description: "+10.8% tis may",
            icon: <UserGroupIcon className="size-5 text-gray-500" />,
            title: "Total customers",
            value: `12,0450`,
        },
        {
            description: "+10.8% this may",
            icon: <UserCheckIcon className="size-5 text-gray-500" />,
            title: "Active Customer",
            value: `128`,
        },
        {
            description: "+0.15% this may",
            icon: <UserMinusIcon className="size-5 text-gray-500" />,
            title: "Inactive Customers",
            value: `67`,
        },
    ];

    return (
        <div className="space-y-8 p-8">
            <PageHeader
                title={"User Management"}
                description={
                    "Manage users, roles and access permissions across the platform"
                }
            />

            <section className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {overviewInfo.map((el, index) => (
                    <StatisticsCard
                        title={el.title}
                        value={el.value}
                        icon={el.icon}
                        key={index}
                        className="min-h-40"
                    >
                        <p className="text-secondary-600 text-xs">
                            {el.description}
                        </p>
                    </StatisticsCard>
                ))}
            </section>

            <Card className="space-y-4">
                <div className="flex flex-wrap justify-between gap-4 px-5">
                    <SearchBox />
                </div>

                <Table data={users?.data ?? []} disableRowSelection={true}>
                    <Table.Header headers={columnHeaders} />
                    <InsureData
                        data={users?.data}
                        loading={isLoading}
                        loadingElement={<UsersLoader />}
                    >
                        <Table.Body>
                            {(user) => (
                                <UserListItem user={user} key={user.id} />
                            )}
                        </Table.Body>
                    </InsureData>
                </Table>
                <EmptyState />

                <Pagination totalCount={totalRecords} pageSize={10} />
            </Card>
        </div>
    );
};

export default Users;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
