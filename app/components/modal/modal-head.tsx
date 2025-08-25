import { CloseIcon } from "~/components/icons";
import { cn } from "~/utils/cn";
import { Dialog } from "radix-ui";
import IconButton from "~/components/buttons/icon-button";

export type ModalHeadProps = {
    title?: string;
    titleClassName?: string;
    description?: string;
    icon?: React.ReactNode;
    children?: React.ReactNode;
    onClose?: VoidFunction;
};

const ModalHead = (props: ModalHeadProps) => {
    return (
        <div className="bg-tertiary-50 flex items-center justify-between px-5 py-4">
            <div className="flex flex-1 items-center gap-4">
                {props.icon}
                <div className="space-y-1 text-gray-700">
                    <Dialog.Title
                        className={cn(
                            "text-base font-semibold",
                            props.titleClassName
                        )}
                    >
                        {props.title}
                    </Dialog.Title>
                    {props.description && (
                        <Dialog.Description className="text-xs text-gray-500">
                            {props.description}
                        </Dialog.Description>
                    )}
                </div>
            </div>

            {props.children ? (
                props.children
            ) : (
                <IconButton
                    icon={<CloseIcon className="size-4" strokeWidth={2} />}
                    // className="apperance-none hover:bg-gray-100 text-gray-600 p-1 rounded-lg"
                    onClick={() => props.onClose && props.onClose()}
                />
            )}
        </div>
    );
};

export default ModalHead;
