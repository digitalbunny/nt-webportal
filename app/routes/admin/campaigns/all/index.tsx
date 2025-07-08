import { type ColumnHeader, createTable } from "~/components/table-v2";
import {
    type TypeCampaign,
    useGetCampaigns,
} from "~/routes/dashboard/bulk-sms/campaigns/resources";
import CampaignListItem from "~/routes/admin/campaigns/all/campaign-list-item";
import CampaignLoader from "~/routes/admin/campaigns/all/loader";
import Card from "~/components/card";
import { FolderSearchIcon } from "~/components/icons";
import InsureData from "~/components/insure-data";
import { Outlet } from "react-router";
import PageHeader from "~/components/page-header";
import Pagination from "~/components/pagination";
import SearchBox from "~/components/search-box";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useSearchParamsState } from "r3-utils/hooks";

const columnHeaders: ColumnHeader[] = [
    { id: "created_by", label: "Customer Name" },
    { id: "id", label: "Campaign Name" },
    { id: "user", label: "Groups" },
    { id: "email", label: "Message Sent" },
    { id: "phone", label: "Delivery Rate" },
    { id: "actions", label: "" },
];

const Table = createTable<TypeCampaign>();

const AllCampaigns = () => {
    const [searchParams] = useSearchParamsState();

    const { campaigns, isLoading } = useGetCampaigns({
        ...searchParams,
    });

    const totalRecords = campaigns?.pagination.total ?? 0;

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no messages at the moment.
        This section will populate after sending messages.`,
        noDataTitle: "No Messages Available!",
        shouldShow: campaigns?.data.length == 0 && !isLoading,
    });

    return (
        <div className="space-y-8">
            <Outlet />

            <PageHeader
                title={"All Campaigns"}
                description={
                    "View, filter and manage all SMS campaigns in one place"
                }
            />

            <Card className="space-y-4">
                <div className="flex flex-wrap justify-between gap-4 px-5">
                    <SearchBox />
                </div>

                <Table data={campaigns?.data ?? []} disableRowSelection={true}>
                    <Table.Header headers={columnHeaders} />
                    <InsureData
                        data={campaigns?.data}
                        loading={isLoading}
                        loadingElement={<CampaignLoader />}
                    >
                        <Table.Body>
                            {(campaign) => (
                                <CampaignListItem campaign={campaign} />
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

export default AllCampaigns;
