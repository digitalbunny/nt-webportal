import { type ColumnHeader, createTable } from "~/components/table-v2";
import { FolderSearchIcon, TrashIcon } from "~/components/icons";
import {
    type TypeContact,
    useGetContacts,
} from "~/routes/dashboard/bulk-sms/contacts/all/resources";
import BasicButton from "~/components/buttons/basic-button";
import Card from "~/components/card";
import ContactActionMenus from "~/routes/dashboard/bulk-sms/contacts/contact-action-menus";
import ContactListItem from "~/routes/dashboard/bulk-sms/contacts/all/contact-list-item";
import ContactLoader from "~/routes/dashboard/bulk-sms/contacts/all/loading-elements";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Hide from "~/components/hide";
import InsureData from "~/components/insure-data";
import { Outlet } from "react-router";
import PageHeader from "~/components/page-header";
import Pagination from "~/components/pagination";
import SearchBox from "~/components/search-box";
import { useDeleteContact } from "~/routes/dashboard/bulk-sms/contacts/all/delete";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useSearchParamsState } from "r3-utils/hooks";
import { useState } from "react";

const columnHeaders: ColumnHeader[] = [
    { id: "id", label: "" },
    { id: "name", label: "Full Name" },
    { id: "email", label: "Email" },
    { id: "number", label: "Phone Number" },
    { id: "createdAt", label: "Added Date" },
    { id: "actions", label: "" },
];

const Table = createTable<TypeContact>();

const Contacts = () => {
    const [searchParams] = useSearchParamsState();
    const [selectedRows, setSelectedRows] = useState<TypeContact[]>([]);

    const { contacts, isLoading } = useGetContacts({ ...searchParams });

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no contacts at the moment.
        To populate this section please click the create new group button
        to add contact group.`,
        noDataTitle: "No Contact Available!",
        shouldShow: contacts?.data.length == 0 && !isLoading,
    });

    const { handleDelete } = useDeleteContact();

    const onDelete = async () => {
        const selectedIds = selectedRows.map((row) => row.id);
        await handleDelete(selectedIds);
        setSelectedRows([]);
    };

    return (
        <div className="space-y-8">
            <Outlet />
            <PageHeader
                title="All Contacts"
                description="Manage created contacts and view them"
            >
                <ContactActionMenus />
            </PageHeader>

            <Card className="space-y-4">
                <div className="flex flex-wrap justify-between gap-4 px-5">
                    <SearchBox />

                    <Hide condition={selectedRows.length == 0}>
                        <BasicButton
                            intent="ghost"
                            className="text-xs"
                            leftIcon={<TrashIcon className="size-4" />}
                            onClick={onDelete}
                        >
                            Delete All
                        </BasicButton>
                    </Hide>
                </div>

                <Table
                    data={contacts?.data || []}
                    clear={selectedRows.length == 0}
                    disableRowSelection={false}
                    onRowSelect={setSelectedRows}
                >
                    <Table.Header headers={columnHeaders} />
                    <InsureData
                        data={contacts?.data}
                        loading={isLoading}
                        loadingElement={<ContactLoader />}
                    >
                        <Table.Body>
                            {(contact) => (
                                <ContactListItem
                                    contact={contact}
                                    key={contact.id}
                                />
                            )}
                        </Table.Body>
                    </InsureData>
                </Table>
                <EmptyState />

                <Pagination
                    totalPages={contacts?.pagination.totalPages ?? 1}
                    currentPage={contacts?.pagination.currentPage ?? 1}
                />
            </Card>
        </div>
    );
};

export default Contacts;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
