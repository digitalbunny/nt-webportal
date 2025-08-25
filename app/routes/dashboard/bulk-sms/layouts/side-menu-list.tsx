import {
    ChartBarIcon,
    CodeFolderIcon,
    ContactIcon,
    HeadsetIcon,
    HomeIcon,
    InvoiceIcon,
    KeyIcon,
    MegaphoneIcon,
    MessageIcon,
    SettingsIcon,
    SourceCodeIcon,
    UserGroupIcon,
    WalletIcon,
} from "~/components/icons";
import type { Menu } from "~/routes/dashboard/bulk-sms/layouts/menu/common";

export const userMenu: Menu[] = [
    {
        icon: <HomeIcon className="size-5" />,
        link: "/dashboard/bulk-sms/home",
        name: "Home",
        pattern: new RegExp("^/dashboard/bulk-sms/home*"),
    },
    {
        icon: <MegaphoneIcon className="size-5" />,
        link: "/dashboard/bulk-sms/campaigns/all",
        name: "Campaigns",
        pattern: new RegExp("^/dashboard/bulk-sms/campaigns*"),
    },
    {
        icon: <ContactIcon className="size-5" />,
        link: "/dashboard/bulk-sms/contacts/all",
        name: "Contacts",
        pattern: new RegExp("^/dashboard/bulk-sms/contacts*"),
    },
    {
        icon: <MessageIcon className="size-5" />,
        link: "/dashboard/bulk-sms/history",
        name: "History",
        pattern: new RegExp("^/dashboard/bulk-sms/history*"),
    },
    // {
    //     icon: <ChartBarIcon className="size-5" />,
    //     link: "/dashboard/bulk-sms/analytics",
    //     name: "Analytics",
    //     pattern: new RegExp("^/dashboard/bulk-sms/analytics*"),
    // },
    {
        icon: <InvoiceIcon className="size-5" />,
        link: "/dashboard/bulk-sms/payments",
        name: "Payments",
        pattern: new RegExp("^/dashboard/bulk-sms/payments*"),
    },
];

export const developerMenu: Menu[] = [
    {
        icon: <SourceCodeIcon className="size-4" />,
        link: "/dashboard/bulk-sms/api",
        name: "API Keys",
        pattern: new RegExp("^/dashboard/bulk-sms/api*"),
    },
    {
        icon: <CodeFolderIcon className="size-4" />,
        link: "/dashboard/bulk-sms/documentation",
        name: "API Documentation",
        pattern: new RegExp("^/dashboard/bulk-sms/settings/documentation*"),
    },
];

export const helpMenu: Menu[] = [
    {
        group: [
            {
                icon: <KeyIcon className="size-4" />,
                link: "/dashboard/bulk-sms/sender-ids",
                name: "Sender ID`s",
                pattern: new RegExp("^/dashboard/bulk-sms/sender-ids*"),
            },
        ],
        icon: <SettingsIcon className="size-4" />,
        link: "/dashboard/bulk-sms/settings*",
        name: "Settings",
        pattern: new RegExp("^/dashboard/bulk-sms/settings*"),
    },
];

export const adminMenu: Menu[] = [
    {
        icon: <HomeIcon className="size-5" />,
        link: "/dashboard",
        name: "Home",
        pattern: new RegExp("^/dashboard$"),
    },
    {
        icon: <KeyIcon className="size-5" />,
        link: "/dashboard/bulk-sms/sender-ids",
        name: "Sender ID`s",
        pattern: new RegExp("^/dashboard/bulk-sms/sender-ids*"),
    },
    {
        icon: <UserGroupIcon className="size-5" />,
        link: "/dashboard/bulk-sms/customers",
        name: "Customers",
        pattern: new RegExp("^/dashboard/bulk-sms/customers*"),
    },
    {
        icon: <ChartBarIcon className="size-5" />,
        link: "/dashboard/bulk-sms/analytics",
        name: "Analytics",
        pattern: new RegExp("^/dashboard/bulk-sms/analytics*"),
    },
    {
        icon: <WalletIcon className="size-5" />,
        link: "/dashboard/bulk-sms/payments",
        name: "Payments",
        pattern: new RegExp("^/dashboard/bulk-sms/payments*"),
    },
];

export const adminHelpMenu: Menu[] = [
    {
        icon: <HeadsetIcon className="size-4" />,
        link: "/dashboard/bulk-sms/support",
        name: "Help Center",
        pattern: new RegExp("^/dashboard/bulk-sms/help*"),
    },
    {
        icon: <SettingsIcon className="size-4" />,
        link: "/dashboard/bulk-sms/settings",
        name: "Settings",
        pattern: new RegExp("^/dashboard/bulk-sms/settings*"),
    },
];
