import { Children, type ReactNode, useMemo } from "react";
import { cn } from "~/utils/cn";
import { Tabs } from "radix-ui";
import { useSearchParamsState } from "r3-utils/hooks";

export type ConversationTabOption = {
    tab: string;
};

export type ConversationTabPanel = {
    id: string;
    name: string;
    icon?: ReactNode;
};

export type ConversationTabProps = {
    tabs: ConversationTabPanel[];
    className?: string;
    panelClassName?: string;
    children: ReactNode;
};

export function ConversationTabs(props: ConversationTabProps) {
    const [searchParams, setSearchParams] =
        useSearchParamsState<ConversationTabOption>();

    const currentTab = useMemo(() => {
        const tab = props.tabs.find((el) => el.id === searchParams.tab);
        return tab?.id ?? props.tabs[0].id;
    }, [searchParams]);

    const onTabChange = (value: string) => {
        setSearchParams({ tab: value });
    };

    return (
        <Tabs.Root
            defaultValue={currentTab}
            onValueChange={(value) => onTabChange(value)}
            className={props.className}
        >
            <Tabs.List
                className={cn(
                    "bg-secondary-800/20 flex max-w-max rounded-full p-1"
                )}
            >
                {props.tabs.map((item, index) => (
                    <Tabs.Trigger
                        key={index}
                        value={item.id}
                        className={cn(
                            "flex cursor-pointer items-center justify-center rounded-2xl px-6 py-1.5 text-sm text-gray-500 focus:outline-none",
                            currentTab == item.id
                                ? "translate-x-0 bg-white"
                                : "translate-x-1 border-transparent"
                        )}
                    >
                        {item.icon}
                        <span>{item.name}</span>
                    </Tabs.Trigger>
                ))}
            </Tabs.List>
            <div className={cn("mt-10", props.panelClassName)}>
                {Children.map(props.children, (child, index) => (
                    <Tabs.Content value={props.tabs[index].id} key={index}>
                        {child}
                    </Tabs.Content>
                ))}
            </div>
        </Tabs.Root>
    );
}
