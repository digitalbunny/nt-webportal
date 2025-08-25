import type { ErrorType, FormErrorType } from "~/types";
import { cn } from "~/utils/cn";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { extractStrings } from "~/utils";
import type { FC } from "react";
import Hide from "~/components/hide";
import { useActionData } from "react-router";

export type ModalFormErrorType = FormErrorType<ErrorType>;

export const ModalFormError: FC<{ className?: string }> = ({ className }) => {
    const actionData = useActionData<ModalFormErrorType>();

    const getErrors = () => {
        if (actionData) {
            const errors = extractStrings(actionData.data?.errors);

            if (!errors.length) {
                errors.unshift(actionData?.errorMessage ?? "");
            }
            return errors.join(". ");
        }
    };

    return (
        <Hide condition={!actionData || actionData.status < 300}>
            <div
                className={cn(
                    "center bg-danger/25 mt-3 gap-2 rounded-md border border-red-800 p-2 pl-3 text-red-800",
                    className
                )}
            >
                <ExclamationTriangleIcon
                    strokeWidth={2}
                    className={"mt-0.5 size-4 shrink-0"}
                />
                <p className={"text-sm/none"}>{getErrors()}</p>
            </div>
        </Hide>
    );
};
