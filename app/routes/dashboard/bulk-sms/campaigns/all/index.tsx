import { type ColumnHeader, createTable } from "~/components/table-v2";
import CampaignHeader from "~/routes/dashboard/bulk-sms/campaigns/campaign-header";
import CampaignListItem from "~/routes/dashboard/bulk-sms/campaigns/campaign-list-item";
import CampaignLoader from "~/routes/dashboard/bulk-sms/campaigns/loading-elements";
import Card from "~/components/card";
import { FolderSearchIcon } from "~/components/icons";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import { Outlet } from "react-router";
import Pagination from "~/components/pagination";
import SearchBox from "~/components/search-box";
import type { TypeCampaign } from "~/routes/dashboard/bulk-sms/campaigns/resources";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useGetCampaigns } from "~/routes/dashboard/bulk-sms/campaigns/resources";
import { useSearchParamsState } from "r3-utils/hooks";
//import StatisticsCard from "~/components/cards/statistics-card";
//import { MessageDoneIcon, MessageIcon, RocketIcon, StackedCoinsIcon } from "~/components/icons";

const columnHeaders: ColumnHeader[] = [
    { id: "id", label: "Campaign Name" },
    { id: "user", label: "Groups" },
    { id: "email", label: "Message Sent" },
    { id: "phone", label: "Delivery Rate" },
    { id: "actions", label: "" },
];

const Table = createTable<TypeCampaign>();

const AllCampaings = () => {
    const [searchParams] = useSearchParamsState();

    const { campaigns, isLoading } = useGetCampaigns({
        ...searchParams,
    });

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no messages at the moment.
        This section will populate after sending messages.`,
        noDataTitle: "No Messages Available!",
        shouldShow: campaigns?.data.length == 0 && !isLoading,
    });

    // This data will be enabled once implementation is complete
    // const summary = [
    //     {
    //         icon: <StackedCoinsIcon className="size-5" />,
    //         name: "Total Compains Sent",
    //         value: "112",
    //     },
    //     {
    //         icon: <MessageIcon className="size-5" />,
    //         name: "Total Message Sent",
    //         value: "2,310",
    //     },
    //     {
    //         icon: <MessageDoneIcon className="size-5" />,
    //         name: "Average Delivery Rate",
    //         value: "85%",
    //     },
    //     {
    //         icon: <RocketIcon className="size-5" />,
    //         name: "Average Delivery Time",
    //         unit: "ms",
    //         value: "1.34",
    //     },
    // ];

    return (
        <div className="space-y-8">
            <Outlet />

            <CampaignHeader
                title="All Campaigns"
                description="Manage all campaigns and view report"
            />

            {/*<div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">*/}
            {/*    {summary.map((item) => (*/}
            {/*        <div className="text-gray-500" key={item.name}>*/}
            {/*            <StatisticsCard*/}
            {/*                title={item.name}*/}
            {/*                value={item.value}*/}
            {/*                unit={item.unit}*/}
            {/*                icon={item.icon}*/}
            {/*            />*/}
            {/*        </div>*/}
            {/*    ))}*/}
            {/*</div>*/}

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

                <Pagination
                    totalPages={campaigns?.pagination.totalPages ?? 1}
                    currentPage={campaigns?.pagination.currentPage ?? 1}
                />
            </Card>
        </div>
    );
};

export default AllCampaings;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
