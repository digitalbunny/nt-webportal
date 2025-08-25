import { cn } from "~/utils";
import type { EmptyStateIllustrationProps } from "~/components/empty-state-illustration";
import type { FC } from "react";
import Hide from "~/components/hide";
import LinkButton from "~/components/buttons/link-button";

interface Props {
    Illustrations: FC<EmptyStateIllustrationProps>;
    illustration?: string;
    title: string;
    titleClassName?: string;
    description: string;
    ctaLink?: string;
    ctaLabel?: string;
    illustrationsClassName?: string;
    wrapperClassName?: string;
}

export const GeneralFallbackUI: FC<Props> = ({
    title,
    titleClassName,
    description,
    ctaLabel,
    Illustrations,
    illustration,
    illustrationsClassName,
    ctaLink,
    wrapperClassName,
}) => {
    return (
        <div
            className={cn(
                "center min-h-40vh flex h-full flex-col space-y-6",
                wrapperClassName
            )}
        >
            <div className={"relative rounded-full bg-cover bg-center"}>
                <Illustrations
                    className={cn(
                        illustrationsClassName,
                        "text-fade relative z-50"
                    )}
                    illustration={illustration}
                />
            </div>

            <div className={"text-center"}>
                <h2 className={cn("pb-2 text-xl font-medium", titleClassName)}>
                    {title}
                </h2>
                <p
                    className={`max-w-md text-center text-sm font-light text-zinc-400`}
                >
                    {description}
                </p>
                <Hide condition={!ctaLink}>
                    <div className={"pt-7"}>
                        <LinkButton
                            intent={"secondary"}
                            className={
                                "text-primary text-md bg-secondary-400 mx-auto w-fit border-none font-semibold"
                            }
                            href={ctaLink!}
                        >
                            {ctaLabel ?? "Reload"}
                        </LinkButton>
                    </div>
                </Hide>
            </div>
        </div>
    );
};
