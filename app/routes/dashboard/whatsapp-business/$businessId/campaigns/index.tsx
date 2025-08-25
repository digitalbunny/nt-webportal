import { type ColumnHeader, createTable } from "~/components/table-v2";
import {
    useGetWBCampaignList,
    type WBCampaignType,
} from "~/routes/dashboard/whatsapp-business/$businessId/campaigns/resources";
import CampaignListItem from "~/routes/dashboard/whatsapp-business/$businessId/campaigns/campaign-list-item";
import CampaignLoading from "~/routes/dashboard/whatsapp-business/$businessId/campaigns/campaign-loading";
import Card from "~/components/card";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import LinkButton from "~/components/buttons/link-button";
import { LinkNewIcon } from "~/components/icons";
import { Outlet } from "react-router";
import Pagination from "~/components/pagination";
import React from "react";
import SearchBox from "~/components/search-box";
import { useEmptyState } from "~/hooks/useEmptyState";

const columnHeaders: ColumnHeader[] = [
    { id: "title", label: "Title" },
    { id: "createdAt", label: "Created On" },
    { id: "status", label: "Status" },
    { id: "actions", label: "Actions" },
];

const Table = createTable<WBCampaignType>();

const WBCampaignsPage = () => {
    const { campaignList, isLoadingCampaigns } = useGetWBCampaignList();

    const EmptyState = useEmptyState({
        illustration: "",
        noDataText: `There are no campaigns at the moment.
        To populate this section please click the add new campaign button
        to add a campaign.`,
        noDataTitle: "No Campaigns Available!",
        shouldShow: !campaignList?.data?.length && !isLoadingCampaigns,
    });

    const totalRecords = campaignList?.pagination.totalPages ?? 0;

    return (
        <>
            <Outlet />
            <section
                className={
                    "no-scrollbar h-[75vh] space-y-4 overflow-y-scroll p-4"
                }
            >
                <div className={"flex w-full items-center justify-between"}>
                    <div className={"flex gap-2"}>
                        <LinkButton
                            leftIcon={<LinkNewIcon className={"size-4"} />}
                            intent={"secondary"}
                            className={"flex flex-row items-center gap-2"}
                            href={"new"}
                        >
                            Upload Document
                        </LinkButton>
                    </div>
                </div>
                <Card className="space-y-4">
                    <div className="flex flex-wrap justify-between gap-4 px-5">
                        <SearchBox />
                    </div>

                    <Table
                        data={campaignList?.data ?? []}
                        disableRowSelection={true}
                    >
                        <Table.Header headers={columnHeaders} />
                        <InsureData
                            data={campaignList?.data}
                            loading={isLoadingCampaigns}
                            loadingElement={<CampaignLoading />}
                        >
                            <Table.Body>
                                {(campaign) => (
                                    <CampaignListItem {...campaign} />
                                )}
                            </Table.Body>
                        </InsureData>
                    </Table>
                    <EmptyState />

                    <Pagination
                        totalPages={totalRecords}
                        currentPage={campaignList?.pagination.currentPage || 1}
                        displaySize={10}
                    />
                </Card>
            </section>
        </>
    );
};

export default WBCampaignsPage;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
