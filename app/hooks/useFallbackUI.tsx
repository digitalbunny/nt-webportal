import { type FC, memo } from "react";
import {
    getErrorMessage,
    isCustomErrorResponse,
    parseErrorResponse,
} from "r3-utils/utils";
import { cn } from "~/utils";
import type { EmptyStateIllustrationProps } from "~/components/empty-state-illustration";
import { GeneralFallbackUI } from "~/components/general-fallback-ui";
import { useRouteError } from "react-router";

const renderError = (error: unknown) => {
    if (isCustomErrorResponse(error)) {
        const parseError = parseErrorResponse(error);
        return parseError.data.message;
    }
    return getErrorMessage(error);
};

export interface UseFallbackUIProps {
    Icon: FC<EmptyStateIllustrationProps>;
    title: string;
    hideCta?: boolean;
    ctaLink?: string;
    ctaLabel?: string;
    description?: string;
    illustration?: string;
    illustrationClassName?: string;
}

export const useFallbackUI = ({
    Icon,
    title,
    ctaLink = ".",
    hideCta = false,
    ctaLabel = "Reload",
    description,
    illustration,
    illustrationClassName,
}: UseFallbackUIProps) => {
    const error = useRouteError();
    const message = renderError(error);

    const FallbackUIComponent = memo(
        ({ className }: { className?: string }) => (
            <GeneralFallbackUI
                Illustrations={Icon}
                illustrationsClassName={cn(
                    "size-24 text-dark-green",
                    illustrationClassName
                )}
                illustration={illustration}
                description={description ?? message}
                title={title}
                ctaLink={hideCta ? undefined : ctaLink}
                ctaLabel={ctaLabel}
                wrapperClassName={cn("space-y-4", className)}
            />
        )
    );

    FallbackUIComponent.displayName = "FallbackUI";

    return FallbackUIComponent;
};
