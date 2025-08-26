import { type ColumnHeader, createTable } from "~/components/table-v2";
import {
    type TypeContactGroup,
    useGetContactGroups,
} from "~/routes/dashboard/bulk-sms/contacts/groups/resources";
import Card from "~/components/card";
import ContactActionMenus from "~/routes/dashboard/bulk-sms/contacts/contact-action-menus";
import { FolderSearchIcon } from "~/components/icons";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import GroupListItem from "~/routes/dashboard/bulk-sms/contacts/groups/group-list-item";
import GroupLoader from "~/routes/dashboard/bulk-sms/contacts/groups/loading-elements";
import InsureData from "~/components/insure-data";
import { Outlet } from "react-router";
import PageHeader from "~/components/page-header";
import Pagination from "~/components/pagination";
import SearchBox from "~/components/search-box";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useSearchParamsState } from "r3-utils/hooks";

const columnHeaders: ColumnHeader[] = [
    { id: "name", label: "Name" },
    { id: "contactCount", label: "Contacts Count" },
    { id: "description", label: "Description" },
    { id: "createdAt", label: "Added Date" },
    { id: "actions", label: "" },
];

const ContactGroups = () => {
    const Table = createTable<TypeContactGroup>();
    const [searchParams] = useSearchParamsState();
    const { groups, isLoading } = useGetContactGroups({
        ...searchParams,
    });

    //const totalRecords = groups?.pagination.total ?? 0;

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no contact groups at the moment.
        To populate this section please click the create new group button
        to add contact group.`,
        noDataTitle: "No Contact Groups Available!",
        shouldShow: groups?.data.length == 0 && !isLoading,
    });

    return (
        <div className="space-y-8">
            <Outlet />

            <PageHeader
                title="Contact Groups"
                description="Manage created groups and view the contacts"
            >
                <ContactActionMenus />
            </PageHeader>

            <Card className="space-y-4">
                <div className="flex flex-wrap justify-between gap-4 px-5">
                    <SearchBox />
                </div>

                <Table data={groups?.data || []} disableRowSelection={true}>
                    <Table.Header headers={columnHeaders} />
                    <InsureData
                        data={groups?.data}
                        loading={isLoading}
                        loadingElement={<GroupLoader />}
                    >
                        <Table.Body>
                            {(group) => (
                                <GroupListItem group={group} key={group.id} />
                            )}
                        </Table.Body>
                    </InsureData>
                </Table>

                <EmptyState />

                <Pagination
                    totalPages={groups?.pagination.totalPages ?? 1}
                    currentPage={groups?.pagination.currentPage ?? 1}
                />
            </Card>
        </div>
    );
};

export default ContactGroups;

export const ErrorBoundary = () => {
    return (
        <GeneralErrorBoundary
            className={"h-auto w-full rounded-xl px-10 py-4"}
        />
    );
};
