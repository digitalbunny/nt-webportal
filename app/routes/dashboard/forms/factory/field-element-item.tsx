import { Cog6ToothIcon, TrashIcon } from "@heroicons/react/24/outline";
import { type FormElementOption, FormFieldFactory } from "~/components/form-builder/types";
import { cn } from "~/utils";
import Divider from "~/components/divider";
import Hide from "~/components/hide";
import IconButton from "~/components/buttons/icon-button";
import { useFormBuilder } from "~/components/form-builder/provider/context";
import { useNavigate } from "react-router";
import { useNotifyDnd } from "~/components/drag-and-drop/context";


type FieldElementItemProps = {
    droppedItem: FormElementOption;
    field: FormFieldFactory;
};

const FieldElementItem = ({ droppedItem, field }: FieldElementItemProps) => {
    const navigate = useNavigate()
    const { remove } = useNotifyDnd<FormElementOption>();
    const { removeById } = useFormBuilder();

    const openPropertiesWindow = () => {
        navigate(
            "/dashboard/forms/factory/new/properties",
            { state: {
                fieldId: field.getId(),
                fieldType: droppedItem.fieldType,
                type: droppedItem.type,
            }}
        );
    }

    const deleteElement = () => {
        removeById(field.getId());
        remove(droppedItem.id);
    }

    return (  
        <div
            className={cn(
                "hover:border-secondary-600 border border-zinc-200 bg-white",
                "hover:ring-secondary-600 rounded-lg p-4 ring ring-transparent",
                "space-y-4"
            )}
        >
            <header className="flex justify-between items-start gap-4">
                <div className="flex-1 space-y-1">
                    <div className="space-y-0.5">
                        <h4 className="text-primary-800 text-sm font-semibold">
                            {field.label}
                        </h4>
                        <div className="text-[10px] flex items-center space-x-3 uppercase">
                            <span>{field.getId()}</span>
                            <Divider axis={"y"} className="h-3.5" />
                            <span>{field.getName()}</span>
                        </div>
                    </div>
                    <p className="text-xs font-medium text-zinc-500">
                        {field.helpText}
                    </p>
                </div>
                <Hide condition={!field.required}>
                    <span 
                        className={cn(
                            "bg-secondary-100 text-secondary-700 text-xs font-medium",
                            "capitalize max-w-max px-2 py-1 rounded-md"
                        )}
                    >
                        {field.required ? "Mandatory" : "Optional"}
                    </span>
                </Hide>
            </header>

            <div className="border border-zinc-200 rounded-md p-4"></div>

            {/* actions */}
            <div className="absolute inset-y-0 -right-8 z-10">
                <div className="flex flex-col items-center justify-start gap-1.5">
                    <IconButton
                        className="bg-primary-800 border-0 text-white"
                        icon={
                            <Cog6ToothIcon
                                className="size-3.5"
                                strokeWidth={2}
                            />
                        }
                        onClick={openPropertiesWindow}
                    />

                    <IconButton
                        className="border-0 bg-red-700 text-white"
                        icon={
                            <TrashIcon
                                className="size-3.5"
                                strokeWidth={2}
                            />
                        }
                        onClick={deleteElement}
                    />
                </div>
            </div>
        </div>
    );
};

export default FieldElementItem;
