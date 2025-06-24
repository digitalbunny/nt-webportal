import Tabs, { type TabProps } from "~/components/tabs/link-tabs";
import ExcludeRouteFromLayout from "~/components/exclude-route-from-layout";
import { Outlet } from "react-router";

const tabs: TabProps[] = [
    {
        name: "General",
        pattern: RegExp("^/admin/settings/overview/*"),
        url: "/admin/settings/overview",
    },
    {
        name: "SMS Rate Configuration",
        pattern: RegExp("^/admin/settings/sms-rates*"),
        url: "/admin/settings/sms-rates",
    },
    {
        name: "User & Access Settings",
        pattern: RegExp("^/admin/settings/access*"),
        url: "/admin/settings/access",
    },
    {
        name: "System Notifications",
        pattern: RegExp("^/admin/settings/notifications*"),
        url: "/admin/settings/notifications",
    },
    {
        name: "Audit Logs",
        pattern: RegExp("^/admin/settings/logs*"),
        url: "/admin/settings/logs",
    },
];

const SettingsLayout = () => {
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
    return <ExcludeRouteFromLayout route={[]} layout={SettingsLayout} />;
};

export default Layout;
