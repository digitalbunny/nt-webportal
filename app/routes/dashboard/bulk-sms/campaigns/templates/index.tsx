import { type ColumnHeader, createTable } from "~/components/table-v2";
import {
    type TypeTemplate,
    useGetTemplates,
} from "~/routes/dashboard/bulk-sms/campaigns/templates/resources";
import CampaignHeader from "~/routes/dashboard/bulk-sms/campaigns/campaign-header";
import Card from "~/components/card";
import { FolderSearchIcon } from "~/components/icons";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import { Outlet } from "react-router";
import Pagination from "~/components/pagination";
import SearchBox from "~/components/search-box";
import TemplateListItem from "~/routes/dashboard/bulk-sms/campaigns/templates/template-list-item";
import TemplateLoader from "~/routes/dashboard/bulk-sms/campaigns/templates/loading-elements";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useSearchParamsState } from "r3-utils/hooks";

const columnHeaders: ColumnHeader[] = [
    { id: "title", label: "Title" },
    { id: "message", label: "Message" },
    { id: "createdAt", label: "Created At" },
    { id: "actions", label: "" },
];

const Templates = () => {
    const Table = createTable<TypeTemplate>();
    const [searchParams] = useSearchParamsState();

    const { templates, isLoading } = useGetTemplates({
        ...searchParams,
    });

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no message templates at the moment. 
        This section will populate after creating new template.`,
        noDataTitle: "No Templates Available!",
        shouldShow: templates?.data.length == 0 && !isLoading,
    });

    return (
        <div className="space-y-8">
            <Outlet />

            <CampaignHeader
                title="All Templates"
                description="Manage reusable message templates"
                buttonText="Create Template"
                buttonHref="/dashboard/bulk-sms/campaigns/templates/new"
            />

            <Card className="space-y-4">
                <div className="flex flex-wrap justify-between gap-4 px-5">
                    <SearchBox />
                </div>

                <Table data={templates?.data ?? []} disableRowSelection={true}>
                    <Table.Header headers={columnHeaders} />
                    <InsureData
                        data={templates?.data}
                        loading={isLoading}
                        loadingElement={<TemplateLoader />}
                    >
                        <Table.Body>
                            {(template) => (
                                <TemplateListItem
                                    template={template}
                                    key={template.id}
                                />
                            )}
                        </Table.Body>
                    </InsureData>
                </Table>
                <EmptyState />
                <Pagination
                    totalPages={templates?.pagination.totalPages ?? 1}
                    currentPage={templates?.pagination.currentPage ?? 1}
                />
            </Card>
        </div>
    );
};

export default Templates;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
