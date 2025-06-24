import type { ElementType, FC, FormEvent, ReactNode } from "react";
import { CloseIcon } from "~/components/icons";
import { cn } from "~/utils/cn";
import { Dialog } from "radix-ui";

export type DialogSize = "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";

import IconButton from "~/components/buttons/icon-button";

interface SlideOverPanelProps {
    children: ReactNode;
    className?: string;
    size?: DialogSize;
    as?: ElementType;
    onSubmit?: (e: FormEvent) => void;
}

const SlideOverPanel: FC<SlideOverPanelProps> = ({
    children,
    className,
    size = "sm",
    as: ElementType = "div",
    ...extra
}) => {
    return (
        <div
            className={cn(
                "relative flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white",
                { "w-[35rem]": size === "3xl" },
                { "w-[34rem]": size === "2xl" },
                { "w-[33rem]": size === "xl" },
                { "w-[32rem]": size === "lg" },
                { "w-[31rem]": size === "md" },
                { "w-[30rem]": size === "sm" },
                className
            )}
        >
            <Dialog.Close asChild>
                <IconButton
                    icon={<CloseIcon className="size-4" />}
                    className="absolute top-5 right-4"
                />
            </Dialog.Close>
            <ElementType {...extra}>{children}</ElementType>
        </div>
    );
};

export default SlideOverPanel;
