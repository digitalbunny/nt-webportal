import Tabs, { type TabProps } from "~/components/tabs/link-tabs";
import ExcludeRouteFromLayout from "~/components/exclude-route-from-layout";
import { Outlet } from "react-router";

const tabs: TabProps[] = [
    {
        name: "All",
        pattern: RegExp("^/dashboard/bulk-sms/campaigns/all*"),
        url: "/dashboard/bulk-sms/campaigns/all",
    },
    // Hidden until supported by the API
    // {
    //     name: "Scheduled",
    //     pattern: RegExp("^/dashboard/campaigns/scheduled*"),
    //     url: "/dashboard/campaigns/scheduled",
    // },
    // {
    //     name: "Archived",
    //     pattern: RegExp("^/dashboard/campaigns/archived*"),
    //     url: "/dashboard/campaigns/archived",
    // },
    // {
    //     name: "Draft",
    //     pattern: RegExp("^/dashboard/campaigns/draft*"),
    //     url: "/dashboard/campaigns/draft",
    // },
    {
        name: "Templates",
        pattern: RegExp("^/dashboard/bulk-sms/campaigns/templates*"),
        url: "/dashboard/bulk-sms/campaigns/templates",
    },
];

const CampaignLayout = () => {
    return (
        <div className="space-y-10">
            <Tabs
                tabs={tabs}
                className="sticky top-0 z-10 mt-2 w-full bg-white"
            />
            <div className="space-y-8 px-8">
                <Outlet />
            </div>
        </div>
    );
};

const Layout = () => {
    return (
        <ExcludeRouteFromLayout
            route={["/campaigns/new", "/campaigns/edit"]}
            layout={CampaignLayout}
        />
    );
};

export default Layout;
