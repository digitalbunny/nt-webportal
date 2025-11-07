import { FieldTypeEnum, FormElementTypeEnum } from "~/components/form-builder/types";
import { useLocationState, useNavigationState } from "r3-utils/hooks";
import BasicButton from "~/components/buttons/basic-button";
import { Fragment } from "react";
import { ModalFormError } from "~/components/modal/modal-form-error";
import PropertiesFormRegistry from "~/components/form-builder/fields/types";
import renderFormField from "~/utils/render-form-field";
import { SlideOver } from "~/components/slider-over/slide-over";
import { useFormBuilder } from "~/components/form-builder/provider/context";
import { useNavigate } from "react-router";
import useRouteModal from "~/hooks/useRouteModal";

export type PropertiesRouteProps = {
    type: FormElementTypeEnum;
    fieldType?: FieldTypeEnum;
    fieldId: string
}

const PropertiesForm = () => {
    const navigate = useNavigate()
    const locationState = useLocationState<PropertiesRouteProps>();
    
    const { closeModal } = useRouteModal();
    const { isSubmitting } = useNavigationState();
    const { updateProperties } = useFormBuilder();
    

    const hook = () => {
        if(locationState === undefined) {
            return PropertiesFormRegistry[FieldTypeEnum.HIDDEN]();
        }
        if(locationState.type === FormElementTypeEnum.FIELD) {
            return PropertiesFormRegistry[locationState.fieldType!]();
        }
        return PropertiesFormRegistry[FieldTypeEnum.HIDDEN]();
    };

    const { fields, handleSubmit } = hook();

    const onSubmit = (values: Record<string, unknown>) => {
        console.log('---------- SUBMITTED VALUES -----------')
        console.log(values)
        if(locationState?.fieldId) {
            updateProperties(locationState.fieldId, values);
        }
        closeModal()
    };

    return (
        <>
            <SlideOver.Header className="flex flex-col items-start space-y-1">
                <h1 className="text-sm text-primary-800 font-semibold">
                    Form Element Settings
                </h1>
                <p className="text-xs text-gray-500">
                    Configure attributes and behaviour of form element
                </p>
            </SlideOver.Header>
            <SlideOver.Content>
                <form 
                    className="flex flex-col justify-between h-full space-y-4" 
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <div className="space-y-4">
                        <ModalFormError />
                        <div className={"space-y-4"}>
                            {fields.map((field) => (
                                <Fragment key={field.name}>
                                    {renderFormField(field)}
                                </Fragment>
                            ))}
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="h-0.5 flex-1 bg-gray-200 rounded-md" />
                            <BasicButton intent={"primary"}>
                                Add Option
                            </BasicButton>
                            <div className="h-0.5 flex-1 bg-gray-200 rounded-md" />
                        </div>
                    </div>
                    <div className="flex justify-end gap-4">
                        <BasicButton 
                            type="button" 
                            intent={"ghost"} 
                            onClick={() => navigate(-1)}
                        >
                            Cancel
                        </BasicButton>
                        <BasicButton 
                            type="submit" 
                            intent={"primary"}
                        >
                            Save Changes
                        </BasicButton>
                    </div>
                </form>
            </SlideOver.Content>
        </>
    )
}

export default PropertiesForm