import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid";
import { type FC, useEffect } from "react";
import { toast as notify, Toaster } from "sonner";
import type { ToastMessage } from "remix-toast";

const Notify: FC<{ toast: ToastMessage }> = ({ toast }) => {
    useEffect(() => {
        if (toast?.type === "error") {
            notify.error(toast.message);
        }
        if (toast?.type === "success") {
            notify.success(toast.message);
        }
    }, [toast]);
    return (
        <Toaster
            position={"top-center"}
            icons={{
                error: <XCircleIcon className={"text-red-500"} />,
                success: <CheckCircleIcon className={"text-green-500"} />,
            }}
        />
    );
};
export default Notify;
