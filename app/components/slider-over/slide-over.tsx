import type { Dispatch, ReactNode } from "react";
import { cn } from "~/utils/cn";
import { Dialog } from "radix-ui";
import { DialogContext } from "~/providers/dialog-provider";

import SlideOverContent from "~/components/slider-over/slider-over-contents";
import SlideOverFooter from "~/components/slider-over/slider-over-footer";
import SlideOverHeader from "~/components/slider-over/slider-over-header";
import SlideOverPanel from "~/components/slider-over/slider-over-panel";

interface SlideOverProps {
    children: ReactNode;
    onClose: Dispatch<boolean>;
    open: boolean;
}

export const SlideOver = ({ onClose, open, children }: SlideOverProps) => {
    return (
        <DialogContext value={{ onClose, open }}>
            <Dialog.Root open={open} onOpenChange={onClose}>
                <Dialog.Portal>
                    <Dialog.Overlay
                        className={cn(
                            "from-primary-950/80 fixed inset-0 top-0 z-20 bg-gradient-to-t",
                            "to-gray-900/50 backdrop-blur-[2px] transition-opacity",

                            "data-[state=open]:animate-in duration-200",
                            "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
                            "data-[state=open]:fade-in-0"
                        )}
                    />

                    <Dialog.Content
                        className={cn(
                            "fixed top-0 right-0 z-50 h-full p-5",
                            "transition-transform duration-300 ease-in-out",
                            "data-[state=open]:animate-in data-[state=closed]:animate-out",
                            "data-[state=open]:slide-in-from-right-full data-[state=closed]:slide-out-to-right-full",
                            "data-[state=open]:duration-300"
                        )}
                    >
                        {children}
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>
        </DialogContext>
    );
};

SlideOver.Panel = SlideOverPanel;
SlideOver.Header = SlideOverHeader;
SlideOver.Content = SlideOverContent;
SlideOver.Footer = SlideOverFooter;
