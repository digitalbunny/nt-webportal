import type { ElementType, FormEvent, ReactNode } from "react";
import { cn } from "~/utils/cn";

export type ModalPanelProps = {
    as?: ElementType;
    children: ReactNode;
    className?: string;
    onSubmit?: (e: FormEvent) => void;
};

const ModalPanel = ({
    className,
    children,
    as: ElementType = "div",
    ...extra
}: ModalPanelProps) => {
    return (
        <ElementType
            className="relative flex h-full w-full flex-col items-center justify-center"
            {...extra}
        >
            <div
                className={cn(
                    "rounded-xl border border-gray-200 bg-white",
                    className
                )}
            >
                {children}
            </div>
        </ElementType>
    );
};

export default ModalPanel;
