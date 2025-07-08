import type { Menu } from "~/routes/dashboard/bulk-sms/layouts/menu/common";

export const userMenu: Menu[] = [
    {
        link: "/profile",
        name: "Profile Overview",
        pattern: new RegExp("^/profile/?"),
    },
    // {
    //     link: "/profile/security/",
    //     name: "Security",
    //     pattern: new RegExp("^/dashboard/security*"),
    // },
    // {
    //     link: "/profile/notifications",
    //     name: "Notifications",
    //     pattern: new RegExp("^/profile/notifications*"),
    // },
];
