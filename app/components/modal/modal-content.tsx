import { cn } from "~/utils/cn";
import type { ReactNode } from "react";

export type ModalContentProps = {
    className?: string;
    children: ReactNode;
};

const ModalContent = (props: ModalContentProps) => {
    return <div className={cn("p-5", props.className)}>{props.children}</div>;
};

export default ModalContent;
