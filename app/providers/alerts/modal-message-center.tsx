import {
    CheckIcon,
    ExclamationCircleIcon,
    ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";
import React, { type FC, type ReactNode } from "react";

import type { BadgeType } from "~/types";
import Modal from "~/components/modal";
import useOpenAndCloseModal from "~/hooks/useRouteModal";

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
                buttonClass:
                    "bg-red-700 border-red-700 hover:bg-red-700/90 text-white",
                icon: (
                    <ExclamationTriangleIcon
                        className={"h-6 w-6 text-red-700"}
                    />
                ),
                iconWrapperClass: "bg-red-700/20 text-danger ",
            };
        }
        case "warning": {
            return {
                buttonClass:
                    "bg-yellow-500 border-yellow-500 hover:bg-yellow-500/80 hover:border-yellow-500/80 text-white",
                icon: (
                    <ExclamationTriangleIcon
                        className={"text-warning h-6 w-6"}
                    />
                ),
                iconWrapperClass: "bg-amber-100 text-warning ",
            };
        }
        case "success": {
            return {
                buttonClass:
                    "bg-secondary-600 border-secondary-600 hover:bg-secondary-700 hover:border-secondary-600",
                icon: <CheckIcon className={"text-success h-6 w-6"} />,
                iconWrapperClass: "bg-green-100 text-success ",
            };
        }
        case "info": {
            return {
                buttonClass: "",
                icon: <CheckIcon className={"text-info h-6 w-6"} />,
                iconWrapperClass: "bg-blue-100 text-info ",
            };
        }

        default:
            return {
                buttonClass: "bg-gray-200 hover:bg-gray-200 text-gray-900",
                icon: <ExclamationCircleIcon className={"h-6 w-6"} />,
                iconWrapperClass: "bg-primary-100 text-primary-600 ",
            };
    }
};

const ModalMessageCenter: FC<IModalMessageCenter> = (alert) => {
    const { open } = useOpenAndCloseModal();
    const { onClose } = alert;

    const { iconWrapperClass, icon } = getIconAndColor(alert.type);

    const handleClose = () => {
        onClose();
        // closeModal();
    };
    return (
        <Modal isOpen={open} onClose={handleClose}>
            <div className="relative transform space-y-8 overflow-hidden rounded-lg border border-gray-200 bg-white text-left sm:max-w-md">
                <section
                    className={`flex items-center justify-center ${iconWrapperClass}`}
                >
                    {icon}
                </section>

                <section className="w-full space-y-3 text-center md:mx-auto md:w-5/6">
                    <h4
                        className="text-lg font-semibold md:text-xl"
                        id="modal-title"
                    >
                        {alert.title}
                    </h4>
                    <p className="text-sm">{alert.message}</p>
                </section>

                <footer className="justify-end p-4 sm:flex sm:px-6">
                    {alert.actions}
                </footer>
            </div>
        </Modal>
    );
};
export default ModalMessageCenter;
