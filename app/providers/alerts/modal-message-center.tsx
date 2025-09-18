import {
    AlertDangerIcon,
    AlertDefaultIcon,
    AlertDisabledIcon,
    AlertInfoIcon,
    AlertSuccessIcon,
    AlertWarningIcon,
} from "~/providers/alerts/icons";
import React, { type FC, type ReactNode } from "react";
import type { BadgeType } from "~/types";
import Modal from "~/components/modal";
import useRouteModal from "~/hooks/useRouteModal";

export interface IModalMessageCenter {
    actions: ReactNode;
    appendTo?: React.RefObject<Element>;
    message: ReactNode;
    onClose: () => void;
    size: string;
    title: string;
    type: BadgeType;
}

export const getIconAndColor = (type: BadgeType) => {
    switch (type) {
        case "danger": {
            return {
                buttonClass: "bg-status-red/80 text-status-red-bg",
                icon: <AlertDangerIcon className={"size-24"} />,
                iconWrapperClass: "from-status-red-bg/10 to-status-red/30",
            };
        }
        case "warning": {
            return {
                buttonClass: "bg-status-yellow/80 text-status-yellow-bg ",
                icon: <AlertWarningIcon className={"size-24"} />,
                iconWrapperClass:
                    "from-status-yellow-bg/10 to-status-yellow/30",
            };
        }
        case "success": {
            return {
                buttonClass: "bg-status-green/90 text-status-green-bg",
                icon: <AlertSuccessIcon className={"size-24"} />,
                iconWrapperClass: "from-status-green-bg/10 to-status-green/30",
            };
        }
        case "info": {
            return {
                buttonClass: "bg-status-blue-bg text-status-blue/20",
                icon: <AlertInfoIcon className={"size-24"} />,
                iconWrapperClass: "from-blue-100/10 to-blue-400/30",
            };
        }
        case "disabled": {
            return {
                buttonClass: "bg-status-grey-bg text-status-grey/20",
                icon: <AlertDisabledIcon className={"size-24"} />,
                iconWrapperClass: "from-status-grey-bg/10 to-status-grey/30",
            };
        }

        default:
            return {
                buttonClass: "bg-status-primary text-status-primary-bg",
                icon: <AlertDefaultIcon className={"size-24"} />,
                iconWrapperClass:
                    "from-status-primary-bg/10 to-status-primary/30",
            };
    }
};

const ModalMessageCenter: FC<IModalMessageCenter> = (alert) => {
    const { open } = useRouteModal();
    const { onClose } = alert;

    const { icon, iconWrapperClass } = getIconAndColor(alert.type);

    const handleClose = () => {
        onClose();
    };
    return (
        <Modal isOpen={open} onClose={handleClose}>
            <div className="relative w-110 transform overflow-hidden rounded-3xl border border-gray-300 bg-white text-left transition-all">
                <div className={"p-4"}>
                    <div
                        className={`center bg-radial from-20% ${iconWrapperClass} flex h-60 w-full rounded-xl px-4 pt-5 pb-4 sm:p-6 sm:pb-4`}
                    >
                        {icon}
                    </div>

                    <div className="flex flex-col items-center px-8 py-4 text-center">
                        <h3
                            className="text-primary-950 max-w-sm text-xl leading-6 font-medium"
                            id="modal-title"
                        >
                            {alert.title}
                        </h3>
                        <div className="mt-2">
                            <p className="text-sm text-neutral-400">
                                {alert.message}
                            </p>
                        </div>
                    </div>
                </div>
                <footer className="flex w-full gap-2 p-4 pt-0">
                    {alert.actions}
                </footer>
            </div>
        </Modal>
    );
};
export default ModalMessageCenter;
