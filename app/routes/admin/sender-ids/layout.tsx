import Tabs, { type TabProps } from "~/components/tabs/link-tabs";
import ExcludeRouteFromLayout from "~/components/exclude-route-from-layout";
import { Outlet } from "react-router";

const tabs: TabProps[] = [
    {
        name: "Overview",
        pattern: RegExp("^/admin/sender-ids/overview/*"),
        url: "/admin/sender-ids/overview",
    },
    {
        name: "All Sender Id's",
        pattern: RegExp("^/admin/sender-ids/all*"),
        url: "/admin/sender-ids/all",
    },
];

const SenderIdLayout = () => {
    return (
        <div>
            <Tabs tabs={tabs} className="mt-2 w-full" />

            <div className="space-y-8 p-8">
                <Outlet />
            </div>
        </div>
    );
};

const Layout = () => {
    return (
        <ExcludeRouteFromLayout
            route={["all/$senderId", "sender-ids/$senderId"]}
            layout={SenderIdLayout}
        />
    );
};

export default Layout;
