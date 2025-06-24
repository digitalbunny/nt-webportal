import Tabs, { type TabProps } from "~/components/tabs/link-tabs";
import ExcludeRouteFromLayout from "~/components/exclude-route-from-layout";
import { Outlet } from "react-router";

const tabs: TabProps[] = [
    {
        name: "Overview",
        pattern: RegExp("^/admin/payments/overview/*"),
        url: "/admin/payments/overview",
    },
    {
        name: "All Purchases",
        pattern: RegExp("^/admin/payments/all*"),
        url: "/admin/payments/all",
    },
];

const PaymentLayout = () => {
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
    return <ExcludeRouteFromLayout route={["new"]} layout={PaymentLayout} />;
};

export default Layout;
