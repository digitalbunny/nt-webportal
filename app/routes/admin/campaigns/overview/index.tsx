import CampaignStatistics from "~/routes/admin/campaigns/overview/campaign-statistics";
import Card from "~/components/card";
import { Outlet } from "react-router";
import PageHeader from "~/components/page-header";

const CampaignOverview = () => {
    return (
        <div className="space-y-8">
            <Outlet />

            <PageHeader
                title={"All Campaigns Overview"}
                description={
                    "Summary of all campaigns activities and performance insights"
                }
            />

            <CampaignStatistics />

            <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                <Card className="px-5 py-3">
                    <h4 className="font-medium">Top 3 campaigns by Volume</h4>
                </Card>
            </section>
        </div>
    );
};

export default CampaignOverview;
