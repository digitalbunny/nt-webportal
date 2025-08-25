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
        link: "/dashboard/home",
        name: "Home",
        pattern: new RegExp("^/dashboard/home*"),
    },
    {
        icon: <MegaphoneIcon className="size-5" />,
        link: "/dashboard/campaigns/all",
        name: "Campaigns",
        pattern: new RegExp("^/dashboard/campaigns*"),
    },
    {
        icon: <ContactIcon className="size-5" />,
        link: "/dashboard/contacts/all",
        name: "Contacts",
        pattern: new RegExp("^/dashboard/contacts*"),
    },
    {
        icon: <MessageIcon className="size-5" />,
        link: "/dashboard/history",
        name: "History",
        pattern: new RegExp("^/dashboard/history*"),
    },
    // {
    //     icon: <ChartBarIcon className="size-5" />,
    //     link: "/dashboard/analytics",
    //     name: "Analytics",
    //     pattern: new RegExp("^/dashboard/analytics*"),
    // },
    {
        icon: <InvoiceIcon className="size-5" />,
        link: "/dashboard/payments",
        name: "Payments",
        pattern: new RegExp("^/dashboard/payments*"),
    },
];

export const developerMenu: Menu[] = [
    {
        icon: <SourceCodeIcon className="size-4" />,
        link: "/dashboard/api",
        name: "API Keys",
        pattern: new RegExp("^/dashboard/api*"),
    },
    {
        icon: <CodeFolderIcon className="size-4" />,
        link: "/dashboard/documentation",
        name: "API Documentation",
        pattern: new RegExp("^/dashboard/settings/documentation*"),
    },
];

export const helpMenu: Menu[] = [
    {
        group: [
            {
                icon: <KeyIcon className="size-4" />,
                link: "/dashboard/sender-ids",
                name: "Sender ID`s",
                pattern: new RegExp("^/dashboard/sender-ids*"),
            },
        ],
        icon: <SettingsIcon className="size-4" />,
        link: "/dashboard/settings*",
        name: "Settings",
        pattern: new RegExp("^/dashboard/settings*"),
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
        link: "/dashboard/sender-ids",
        name: "Sender ID`s",
        pattern: new RegExp("^/dashboard/sender-ids*"),
    },
    {
        icon: <UserGroupIcon className="size-5" />,
        link: "/dashboard/customers",
        name: "Customers",
        pattern: new RegExp("^/dashboard/customers*"),
    },
    {
        icon: <ChartBarIcon className="size-5" />,
        link: "/dashboard/analytics",
        name: "Analytics",
        pattern: new RegExp("^/dashboard/analytics*"),
    },
    {
        icon: <WalletIcon className="size-5" />,
        link: "/dashboard/payments",
        name: "Payments",
        pattern: new RegExp("^/dashboard/payments*"),
    },
];

export const adminHelpMenu: Menu[] = [
    {
        icon: <HeadsetIcon className="size-4" />,
        link: "/dashboard/support",
        name: "Help Center",
        pattern: new RegExp("^/dashboard/help*"),
    },
    {
        icon: <SettingsIcon className="size-4" />,
        link: "/dashboard/settings",
        name: "Settings",
        pattern: new RegExp("^/dashboard/settings*"),
    },
];
