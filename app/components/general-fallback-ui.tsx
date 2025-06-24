import type { FC, ReactNode } from "react";
import { cn } from "~/utils/cn";
import Hide from "~/components/hide";
import LinkButton from "~/components/buttons/link-button";

interface Props {
    illustration: ReactNode;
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
    illustration,
    ctaLink,
    wrapperClassName,
}) => {
    return (
        <div
            className={cn(
                "center flex h-full flex-col space-y-4",
                wrapperClassName
            )}
        >
            {illustration}

            <div className={"text-center"}>
                <h2
                    className={cn(
                        "pb-2 text-2xl font-semibold",
                        titleClassName
                    )}
                >
                    {title}
                </h2>
                <p className={`text-dark/60 max-w-md text-center text-sm`}>
                    {description}
                </p>
                <Hide condition={!ctaLink}>
                    <div className={"pt-7"}>
                        <LinkButton
                            intent="ghost"
                            className={
                                "text-primary mx-auto w-fit bg-transparent"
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
