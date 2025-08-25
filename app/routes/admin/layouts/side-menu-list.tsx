import {
    ChartBarIcon,
    HeadsetIcon,
    HomeIcon,
    KeyIcon,
    MegaphoneIcon,
    SettingsIcon,
    UserGroupIcon,
    WalletIcon,
} from "~/components/icons";
import type { Menu } from "~/routes/dashboard/bulk-sms/layouts/menu/common";

export const adminMenu: Menu[] = [
    {
        icon: <HomeIcon className="size-5" />,
        link: "/admin/home",
        name: "Dashboard",
        pattern: new RegExp("^/admin/home*"),
    },
];

export const operationMenu: Menu[] = [
    {
        icon: <UserGroupIcon className="size-5" />,
        link: "/admin/users",
        name: "User Management",
        pattern: new RegExp("^/admin/users*"),
    },
    {
        icon: <MegaphoneIcon className="size-5" />,
        link: "/admin/campaigns/overview",
        name: "Campaign Management",
        pattern: new RegExp("^/admin/campaigns*"),
    },
    {
        icon: <WalletIcon className="size-5" />,
        link: "/admin/payments/overview",
        name: "Payments & Billing",
        pattern: new RegExp("^/admin/payments*"),
    },
    {
        icon: <KeyIcon className="size-5" />,
        link: "/admin/sender-ids/overview",
        name: "Sender ID Management",
        pattern: new RegExp("^/admin/sender-ids*"),
    },
    {
        icon: <ChartBarIcon className="size-5" />,
        link: "/admin/analytics",
        name: "Report & Analytics",
        pattern: new RegExp("^/admin/analytics*"),
    },
];

export const toolsMenu: Menu[] = [
    {
        icon: <HeadsetIcon className="size-4" />,
        link: "/admin/support",
        name: "Customer Support",
        pattern: new RegExp("^/admin/help*"),
    },
    {
        icon: <SettingsIcon className="size-4" />,
        link: "/admin/settings/sms-rates",
        name: "Settings",
        pattern: new RegExp("^/admin/settings*"),
    },
];
