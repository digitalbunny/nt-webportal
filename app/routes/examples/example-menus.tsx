import { PencilEditIcon, TrashIcon } from "~/components/icons";
import { type QueryTabPanel, QueryTabs } from "~/components/tabs/query-tabs";
import Tabs, { type TabProps } from "~/components/tabs/link-tabs";
import { ActionDropdownMenu } from "~/components/dropdown-menus";
import type { IDropdownMenu } from "~/components/dropdown-menus/common";

import Avatar from "~/components/avatar";

const ExampleMenus = () => {
    const actionMenus: IDropdownMenu[] = [
        {
            icon: <PencilEditIcon />,
            name: "Edit",
            onClick: () => {},
        },
        {
            icon: <TrashIcon />,
            name: "Delete",
            onClick: () => {},
        },
    ];

    const tabs: TabProps[] = [
        {
            name: "All Campaings",
            pattern: RegExp("^/examples*"),
            url: "/examples",
        },
        {
            name: "Sent(20)",
            pattern: RegExp("^/dashboard/campaings*"),
            url: "/examples",
        },
        {
            name: "Scheduled(6)",
            pattern: RegExp("^/dashboard/campaings*"),
            url: "/examples",
        },
        {
            name: "Templates",
            pattern: RegExp("^/dashboard/campaings*"),
            url: "/examples",
        },
    ];

    const queryTabItems: QueryTabPanel[] = [
        {
            id: "immediately",
            name: "Immediately",
        },
        {
            id: "later",
            name: "Later",
        },
        {
            id: "recurring",
            name: "Recurring",
        },
    ];

    return (
        <div className="flex items-center gap-4">
            <ActionDropdownMenu menuItems={actionMenus} />

            <ActionDropdownMenu
                menuItems={actionMenus}
                trigger={
                    <Avatar
                        name="Peter Msechu"
                        url="https://i.pravatar.cc/400"
                        size={32}
                    />
                }
            />

            <Tabs tabs={tabs} className="w-full" />

            <QueryTabs tabs={queryTabItems} panelClassName="mt-8">
                <div></div>

                <div></div>
            </QueryTabs>
        </div>
    );
};

export default ExampleMenus;
