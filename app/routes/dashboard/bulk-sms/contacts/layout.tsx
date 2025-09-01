import Tabs, { type TabProps } from "~/components/tabs/link-tabs";
import { Outlet } from "react-router";

const tabs: TabProps[] = [
    {
        name: "All Contacts",
        pattern: RegExp("^/dashboard/bulk-sms/contacts/all*"),
        url: "/dashboard/bulk-sms/contacts/all",
    },
    {
        name: "Contact Groups",
        pattern: RegExp("^/dashboard/bulk-sms/contacts/groups*"),
        url: "/dashboard/bulk-sms/contacts/groups",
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
