import { Link, useLocation } from "react-router";
import { type FC } from "react";
import type { IconType } from "~/types";
import { twMerge } from "tailwind-merge";

export type TabProps = {
    icon?: IconType;
    name?: string;
    pattern: RegExp;
    url: string;
};

const Tabs: FC<{
    tabs: TabProps[];
    activeClassName?: string;
    className?: string;
    loading?: boolean;
    loadingTabs?: number;
}> = ({ tabs, className }) => {
    return (
        <div
            className={twMerge(
                "relative flex w-fit gap-4 border-b border-gray-200 px-4",
                className
            )}
        >
            {tabs.map((tab) => (
                <TabItem key={tab.name} tab={{ ...tab }} />
            ))}
        </div>
    );
};

export default Tabs;

const TabItem: FC<{ tab: TabProps }> = ({ tab }) => {
    const { pathname } = useLocation();
    const isActive = tab.pattern.test(pathname);

    return (
        <Link
            to={tab.url}
            className={twMerge(
                "relative z-10 flex cursor-pointer items-center gap-2 space-x-2 px-5 py-2",
                "border-b border-b-transparent bg-transparent text-gray-400",
                "text-center text-sm whitespace-nowrap",
                isActive &&
                    "text-secondary-600 -mb-px rounded-t-xl border !border-b-0 border-gray-200 bg-white font-semibold"
            )}
        >
            {tab.icon}
            {tab.name}
        </Link>
    );
};
