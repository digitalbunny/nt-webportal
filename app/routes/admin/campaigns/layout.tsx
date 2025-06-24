import Tabs, { type TabProps } from "~/components/tabs/link-tabs";
import ExcludeRouteFromLayout from "~/components/exclude-route-from-layout";
import { Outlet } from "react-router";

const tabs: TabProps[] = [
    {
        name: "Overview",
        pattern: RegExp("^/admin/campaigns/overview/*"),
        url: "/admin/campaigns/overview",
    },
    {
        name: "All Campaigns",
        pattern: RegExp("^/admin/campaigns/all*"),
        url: "/admin/campaigns/all",
    },
];

const CampaignLayout = () => {
    return (
        <div className="space-y-10">
            <Tabs tabs={tabs} className="mt-2 w-full" />

            <div className="space-y-8 px-8">
                <Outlet />
            </div>
        </div>
    );
};

const Layout = () => {
    return <ExcludeRouteFromLayout route={["new"]} layout={CampaignLayout} />;
};

export default Layout;
