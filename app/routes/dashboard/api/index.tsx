import { type ColumnHeader, createTable } from "~/components/table-v2";
import { FolderSearchIcon, PlusIcon } from "~/components/icons";
import ApiListItem from "~/routes/dashboard/api/api-list-item";
import ApiListLoading from "~/routes/dashboard/api/api-list-loading";
import type { ApiTokenType } from "~/routes/dashboard/api/resources";
import Card from "~/components/card";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import LinkButton from "~/components/buttons/link-button";
import { Outlet } from "react-router";
import PageHeader from "~/components/page-header";
//import Pagination from "~/components/pagination";
import SearchBox from "~/components/search-box";
import { useEmptyState } from "~/hooks/useEmptyState";

const columnHeaders: ColumnHeader[] = [
    { id: "token", label: "API Token" },
    { id: "createdAt", label: "Created At" },
    { id: "lastUsed", label: "Last Used" },
    { id: "createdBy", label: "Created By" },
    { id: "actions", label: "Actions" },
];

const Table = createTable<ApiTokenType>();

const ApiKeys = () => {
    const fakeApiKeys: ApiTokenType[] = [
        {
            createdAt: "2025-07-15T10:30:00Z",
            createdBy: "John Doe",
            id: 1,
            lastUsed: "2025-08-01T14:00:00Z",
            name: "JAPI12",
        },
        {
            createdAt: "2025-07-20T09:00:00Z",
            createdBy: "Jane Smith",
            id: 2,
            lastUsed: "2025-08-01T14:00:00Z",
            name: "JAPI2",
        },
    ];

    const EmptyState = useEmptyState({
        NoDataIcon: FolderSearchIcon,
        noDataText: `There are no API Keys at the moment. 
        This section will populate after creating API Keys.`,
        noDataTitle: "No API Keys Available!",
        shouldShow: false,
    });

    return (
        <>
            <Outlet />
            <div className="space-y-8 p-8">
                <PageHeader
                    title={"Generated Keys"}
                    description={
                        "As a developer, you have full control over your API keys. Generate, view, and revoke API keys securely. Protect your keys to prevent unauthorized access and ensure smooth integration with Notify services."
                    }
                >
                    <LinkButton
                        href={"new"}
                        intent={"primary"}
                        leftIcon={<PlusIcon className="size-4" />}
                    >
                        Create New API key
                    </LinkButton>
                </PageHeader>
                <Card className="space-y-4">
                    <div className="flex flex-wrap justify-between gap-4 px-5">
                        <SearchBox />
                    </div>

                    <Table data={fakeApiKeys ?? []} disableRowSelection={true}>
                        <Table.Header headers={columnHeaders} />
                        <InsureData
                            data={fakeApiKeys}
                            loading={false}
                            loadingElement={<ApiListLoading />}
                        >
                            <Table.Body>
                                {(apiToken) => <ApiListItem {...apiToken} />}
                            </Table.Body>
                        </InsureData>
                    </Table>

                    <EmptyState />

                    {/*<Pagination totalCount={totalRecords} pageSize={10} />*/}
                </Card>
            </div>
        </>
    );
};

export default ApiKeys;

export const ErrorBoundary = () => {
    return (
        <GeneralErrorBoundary
            className={"h-auto w-full rounded-xl px-10 py-4"}
        />
    );
};
