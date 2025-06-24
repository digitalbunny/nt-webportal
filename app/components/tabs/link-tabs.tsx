import { Link, useLocation } from "react-router";
import { type FC } from "react";
import { twMerge } from "tailwind-merge";

export type TabProps = {
    name: string;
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
                "relative flex w-fit gap-4 border-b border-gray-200",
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
                "relative z-10 block cursor-pointer items-center gap-2 space-x-2 px-5 py-2",
                "border-b border-b-transparent bg-transparent text-gray-400",
                "text-center text-sm whitespace-nowrap",
                isActive &&
                    "text-secondary-600 border-b-secondary-600 -mb-px font-semibold"
            )}
        >
            {tab.name}
        </Link>
    );
};
