import React, {
    createContext,
    type FC,
    type ReactElement,
    type ReactNode,
    useContext,
    useState,
} from "react";
import type { BadgeType } from "~/types";
import BasicButton from "~/components/buttons/basic-button";
import Hide from "~/components/hide";
import { useNavigationState } from "r3-utils/hooks";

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
    const { isSubmitting } = useNavigationState();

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
            okayText: "Yes, continue.",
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
        return (
            <>
                <Hide condition={alert.hideCloseButton}>
                    <BasicButton
                        loading={isSubmitting}
                        onClick={() => handleClose(alert, alert.actions[0])}
                        type="button"
                        intent={"secondary"}
                        className="hover:text-primary-800 w-full rounded-full border border-gray-300 bg-white p-3 text-sm font-medium text-gray-900 shadow-sm hover:bg-gray-50"
                    >
                        {alert.cancelText}
                    </BasicButton>
                </Hide>

                <BasicButton
                    loading={isSubmitting}
                    onClick={() => handleClose(alert, alert.actions[1])}
                    type="button"
                    intent={"primary"}
                    className={`bg-primary-900 w-full rounded-full p-3 text-sm font-medium text-white shadow-sm`}
                >
                    {alert.okayText}
                </BasicButton>
            </>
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
