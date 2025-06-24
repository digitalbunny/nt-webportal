import Tabs, { type TabProps } from "~/components/tabs/link-tabs";
import { Outlet } from "react-router";

const tabs: TabProps[] = [
    {
        name: "All Contacts",
        pattern: RegExp("^/dashboard/contacts/all*"),
        url: "/dashboard/contacts/all",
    },
    {
        name: "Contact Groups",
        pattern: RegExp("^/dashboard/contacts/groups*"),
        url: "/dashboard/contacts/groups",
    },
];

const ContactLayout = () => {
    return (
        <div className="space-y-10">
            <Tabs tabs={tabs} className="mt-2 w-full" />

            <div className="px-8">
                <Outlet />
            </div>
        </div>
    );
};

export default ContactLayout;
