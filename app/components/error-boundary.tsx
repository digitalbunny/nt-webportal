import {
    ExclamationTriangleIcon,
    ShieldExclamationIcon,
} from "@heroicons/react/24/outline";
import {
    FileUnknownIcon,
    NetworkOfflineIcon,
    ServerOffIcon,
} from "~/components/icons";
import {
    HTTP_FORBIDDEN,
    HTTP_INTERNAL_SERVER_ERROR,
    HTTP_NOT_ACCEPTABLE,
    HTTP_SERVICE_NOT_AVAILABLE,
    OFFLINE_ERROR_CODE,
} from "~/constants";
import { isCustomErrorResponse, parseErrorResponse } from "r3-utils/utils";
import { useFallbackUI, type UseFallbackUIProps } from "~/hooks/useFallbackUI";
import { cn } from "~/utils/cn";
import type { FC } from "react";
import { useRouteError } from "react-router";

const errorMap: Record<number, UseFallbackUIProps> = {
    [HTTP_FORBIDDEN]: {
        Icon: ShieldExclamationIcon,
        description: "You are not authorized to view this page",
        title: "Unauthorized Access",
    },
    [HTTP_INTERNAL_SERVER_ERROR]: {
        Icon: ServerOffIcon,
        description: "Internal Server Error, please try again later",
        title: "Server Error",
    },
    [HTTP_NOT_ACCEPTABLE]: {
        Icon: FileUnknownIcon,
        title: "Invalid Data",
    },
    [HTTP_SERVICE_NOT_AVAILABLE]: {
        Icon: ServerOffIcon,
        description: "There is no connection to the server",
        title: "No Connection",
    },
    [OFFLINE_ERROR_CODE]: {
        Icon: NetworkOfflineIcon,
        title: "No Connection",
    },
};

export const GeneralErrorBoundary: FC<{ className?: string }> = ({
    className,
}) => {
    const error = useRouteError();

    let fallbackUIProp: UseFallbackUIProps = {
        Icon: ExclamationTriangleIcon,
        title: "Unexpected Error",
    };

    // Determine the error status and fallback UI properties
    if (isCustomErrorResponse(error)) {
        const { status } = parseErrorResponse(error);
        fallbackUIProp = errorMap[status] || fallbackUIProp;
    }

    const ErrorComponent = useFallbackUI(fallbackUIProp);

    return (
        <ErrorComponent
            className={cn(
                "bg-surface-container/30 flex-1 rounded-lg",
                className
            )}
        />
    );
};
