import React, {
    createContext,
    type FC,
    type ReactElement,
    type ReactNode,
    useContext,
    useState,
} from "react";
import type { BadgeType } from "~/types";
import { getIconAndColor } from "~/providers/alerts/modal-message-center";

import BasicButton from "~/components/buttons/basic-button";
import Hide from "~/components/hide";

export const randomId = () => Math.random().toString(36).slice(2);

export interface IAlert {
    actions: string[];
    appendTo?: React.RefObject<Element>;
    callback?: (action: string) => void;
    cancelText: string;
    hideCloseButton: boolean;
    id: string;
    message: ReactNode;
    okayText: string;
    open: boolean;
    size: string;
    title: string;
    type: "success" | "info" | "warning" | "danger";
}

export interface IConfirmOptions {
    appendTo?: React.RefObject<Element>;
    cancelText?: string;
    hideCloseButton?: boolean;
    message?: ReactNode;
    okayText?: string;
    open?: boolean;
    title?: string;
    type?: BadgeType;
}

interface IAlertContext {
    alerts: IAlert[];
    clearAlerts: () => void;
    confirm: (options?: IConfirmOptions) => Promise<boolean>;
    handleClose: (alert: IAlert, action: string) => Promise<unknown>;
    renderActions: (alert: IAlert) => ReactElement;
}

const AlertContext = createContext<IAlertContext | null>(null);

export const AlertProvider: FC<{ children: ReactNode }> = ({ children }) => {
    const [alerts, setAlerts] = useState<IAlert[]>([]);

    async function handleClose(al: IAlert, action: string) {
        const alertId = al.id;
        if (al.callback) {
            al.callback(action);
        }

        const updatesAlerts = alerts.map((alert) => {
            if (alert.id === alertId) return { ...alert, open: false };
            return alert;
        });

        setAlerts(updatesAlerts);
        setAlerts(alerts.filter(({ id }) => id !== alertId));
    }

    const confirm = (options = {}) => {
        const alert: IAlert = {
            actions: [],
            cancelText: "Cancel",
            hideCloseButton: false,
            id: randomId(),
            message: "The action cannot be undone",
            okayText: "Yes, continue",
            open: true,
            size: "md",
            title: "Are you sure?",
            type: "info",
            ...(options || {}),
        };

        alert.actions = [alert.cancelText, alert.okayText];
        return new Promise((resolve) => {
            setAlerts([
                {
                    ...alert,
                    callback: (action) => resolve(action === alert.actions[1]),
                },
            ]);
        }) as Promise<boolean>;
    };

    function renderActions(alert: IAlert): ReactElement {
        const { buttonClass } = getIconAndColor(alert.type);

        return (
            <div className="flex gap-4">
                <Hide condition={alert.hideCloseButton}>
                    <BasicButton
                        intent="ghost"
                        onClick={() => handleClose(alert, alert.actions[0])}
                        type="button"
                        className="focus:outline-none"
                    >
                        {alert.cancelText}
                    </BasicButton>
                </Hide>

                <BasicButton
                    intent="primary"
                    onClick={() => handleClose(alert, alert.actions[1])}
                    type="button"
                    className={`inline-flex ${buttonClass}`}
                >
                    {alert.okayText}
                </BasicButton>
            </div>
        );
    }

    const clearAlerts = () => {
        setAlerts([]);
    };
    const value = {
        alerts,
        clearAlerts,
        confirm,
        handleClose,
        renderActions,
    };

    return (
        <AlertContext.Provider value={value}>{children}</AlertContext.Provider>
    );
};

export function useAlerts() {
    const context = useContext(AlertContext);
    if (!context) {
        throw new Error(
            "useAlert hook should be used inside of AlertProvider."
        );
    }
    return context;
}

export default AlertProvider;
