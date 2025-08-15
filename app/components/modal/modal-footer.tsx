import BasicButton from "~/components/buttons/basic-button";
import { cn } from "~/utils/cn";
import Hide from "~/components/hide";

export type ModalFooterProps = {
    className?: string;
    cancelLabel?: string;
    submitLabel?: string;
    isSubmitting?: boolean;
    onSave?: VoidFunction;
    onCancel?: VoidFunction;
    hideSubmit?: boolean;
};

const ModalFooter = (props: ModalFooterProps) => {
    return (
        <div className={cn("flex justify-end gap-4 p-4", props.className)}>
            <BasicButton
                intent="ghost"
                type={"button"}
                className="min-w-32 border-0 bg-gray-200 font-medium text-gray-500"
                disabled={props.isSubmitting}
                onClick={props.onCancel}
            >
                {props.cancelLabel ?? "Cancel"}
            </BasicButton>

            <Hide condition={!!props.hideSubmit}>
                <BasicButton
                    type="submit"
                    intent="primary"
                    className="min-w-32 font-medium"
                    loading={props.isSubmitting}
                    onClick={props.onSave}
                >
                    {props.submitLabel ?? "Submit"}
                </BasicButton>
            </Hide>
        </div>
    );
};
export default ModalFooter;
