import { cn } from "~/utils/cn";
import { Dialog } from "radix-ui";
import ModalContent from "~/components/modal/modal-content";
import ModalFooter from "~/components/modal/modal-footer";
import ModalHead from "~/components/modal/modal-head";
import ModalPanel from "~/components/modal/modal-panel";
import type { ReactNode } from "react";

type ModalProps = {
    isOpen: boolean;
    children: ReactNode;
    onClose: VoidFunction;
    className?: string;
};

const Modal = (props: ModalProps) => {
    return (
        <Dialog.Root open={props.isOpen} onOpenChange={() => props.onClose()}>
            <Dialog.Portal>
                <Dialog.Overlay
                    onClick={() => props.onClose()}
                    className={cn(
                        "from-primary-500/60 fixed inset-0 top-0 z-20 bg-gradient-to-t",
                        "to-gray-900/20 backdrop-blur-[2px] transition-opacity",

                        "data-[state=open]:animate-in duration-200",
                        "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
                        "data-[state=open]:fade-in-0"
                    )}
                />
                <Dialog.Content
                    className={cn(
                        "fixed inset-0 z-50 flex flex-col items-center justify-center p-5",
                        "data-[state=open]:animate-in data-[state=closed]:animate-out",
                        "data-[state=open]:zoom-in-95 data-[state=closed]:fade-out-0",
                        "data-[state=closed]:duration-300 data-[state=open]:duration-300"
                    )}
                >
                    {props.children}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

Modal.Head = ModalHead;
Modal.Content = ModalContent;
Modal.Panel = ModalPanel;
Modal.Footer = ModalFooter;

export default Modal;
