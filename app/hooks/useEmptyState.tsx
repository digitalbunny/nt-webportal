import { memo, useMemo } from "react";
import { cn } from "~/utils";
import EmptyStateIllustration from "~/components/empty-state-illustration";
import Hide from "~/components/hide";
import type { IconType } from "~/types";
import { SearchIcon } from "~/components/icons";
import { useFallbackUI } from "~/hooks/useFallbackUI";
import { useSearchParamsState } from "r3-utils/hooks";

type EmptyStateProps = {
    illustration: string | IconType;
    illustrationClassName?: string;
    searchNotFoundText?: string;
    noDataTitle: string;
    noDataText: string;
    shouldShow: boolean;
    ctaLink?: string;
    ctaLabel?: string;
    hideCta?: boolean;
};

export const useEmptyState = ({
    illustration,
    illustrationClassName,
    searchNotFoundText,
    noDataTitle,
    noDataText,
    shouldShow,
    ctaLink,
    ctaLabel,
    hideCta,
}: EmptyStateProps) => {
    const [{ q: searchQuery }] = useSearchParamsState<{ q: string }>();

    const defaultSearchNotFoundText =
        searchNotFoundText || `No results found with keyword ${searchQuery}`;

    const emptyState = useMemo(() => {
        if (searchQuery) {
            return {
                Icon: SearchIcon,
                description: defaultSearchNotFoundText,
                title: "Not Found",
            };
        }
        const isIconComponent =
            typeof illustration === "function" ||
            (typeof illustration === "object" && illustration !== null);

        return {
            Icon: isIconComponent
                ? (illustration as IconType)
                : EmptyStateIllustration,
            description: noDataText,
            illustration: isIconComponent
                ? undefined
                : (illustration as string),
            title: noDataTitle,
        };
    }, [
        illustration,
        searchQuery,
        defaultSearchNotFoundText,
        noDataTitle,
        noDataText,
    ]);

    const EmptyState = useFallbackUI({
        Icon: emptyState.Icon,
        ctaLabel,
        ctaLink,
        description: emptyState.description,
        hideCta,
        illustration,
        illustrationClassName: searchQuery
            ? "size-10"
            : illustrationClassName || "size-16",
        title: emptyState.title,
    });

    const EmptyStateComponent = memo(
        ({ className }: { className?: string }) => (
            <Hide condition={!shouldShow}>
                <EmptyState
                    className={cn(
                        "bg-surface-container/20 h-full py-8",
                        className
                    )}
                />
            </Hide>
        )
    );

    EmptyStateComponent.displayName = "EmptyStateComponent";

    return EmptyStateComponent;
};
