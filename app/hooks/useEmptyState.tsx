import { memo, useMemo } from "react";
import { cn } from "~/utils/cn";
import Hide from "~/components/hide";
import type { IconType } from "~/types";
import { SearchIcon } from "~/components/icons";
import { useFallbackUI } from "~/hooks/useFallbackUI";
import { useSearchParamsState } from "r3-utils/hooks";

type EmptyStateProps = {
    NoDataIcon: IconType;
    searchNotFoundText?: string;
    noDataTitle: string;
    noDataText: string;
    shouldShow: boolean;
    ctaLink?: string;
};

export const useEmptyState = ({
    NoDataIcon,
    searchNotFoundText,
    noDataTitle,
    noDataText,
    shouldShow,
    ctaLink,
}: EmptyStateProps) => {
    const [{ q: searchQuery }] = useSearchParamsState<{ q: string }>();

    const emptyState = useMemo(() => {
        return {
            Icon: searchQuery ? SearchIcon : NoDataIcon,
            description: searchQuery ? searchNotFoundText : noDataText,
            title: searchQuery ? "Not Found" : noDataTitle,
        };
    }, [NoDataIcon, searchNotFoundText, noDataTitle, noDataText, searchQuery]);

    const EmptyState = useFallbackUI({
        Icon: emptyState.Icon,
        ctaLink: searchQuery ? "" : ctaLink,
        description: emptyState.description,
        title: emptyState.title,
    });

    const EmptyStateComponent = memo(
        ({ className }: { className?: string }) => (
            <Hide condition={!shouldShow}>
                <EmptyState
                    className={cn(
                        "bg-surface-container/20 h-[73vh]",
                        className
                    )}
                />
            </Hide>
        )
    );

    EmptyStateComponent.displayName = "EmptyStateComponent";

    return EmptyStateComponent;
};
