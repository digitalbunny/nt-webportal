import { BuilderContext, type BuilderContextType } from "~/components/form-builder/provider/context";
import { type Element, FieldTypeEnum, type FormElementOption, FormElementTypeEnum, TextTypeEnum } from "~/components/form-builder/types";
import { type ReactNode, useState } from "react";

import DateFormField from "~/components/form-builder/fields/date-field";
import HiddenFormField from "~/components/form-builder/fields/hidden-field";
import NumberFormField from "~/components/form-builder/fields/number-field";
import SelectFormField from "~/components/form-builder/fields/select-field";
import TextAreaFormField from "~/components/form-builder/fields/text-area-field";
import TextFormField from "~/components/form-builder/fields/text-field";
import TimeFormField from "~/components/form-builder/fields/time-field";



type Props = {
    children: ReactNode
}

const FormBuilderProvider = ({ children }: Props) => {
    const [elementList, setElementList] = useState<Element[]>([]);

    const removeByIndex = (index: number) => {
        setElementList(elementList.filter((_, i) => index !== i));
    }

    const removeById = (id: string) => {
        setElementList(elementList.filter((el) =>  el.getId() !== id));
    }

    const getUniqueId = () => Math.random().toString(36).slice(2, 12).toUpperCase();

    const updateProperties = (elementId: string, json: Record<string, unknown>) => {
        const element = elementList.find(el => el.getId() == elementId)
        const elementIndex = elementList.findIndex(el => el.getId() == elementId)
        if(element == undefined) {
            return
        }

        element.fromJson(json);
        setElementList(prev => {
            const updated = [...prev];
            updated[elementIndex] = element;
            return updated;
        })
    }

    const createElement = (value: FormElementOption) => {
        if(value.type == FormElementTypeEnum.WIDGET) {
            // PASS
        } else {
            switch(value.fieldType) {
                case FieldTypeEnum.VARCHAR:
                    setElementList(prev => [...prev, new TextFormField(getUniqueId(), "")])
                    break;
                case FieldTypeEnum.TEXT:
                    setElementList(prev => [...prev, new TextAreaFormField(getUniqueId(), "")])
                    break;
                case FieldTypeEnum.NUMBER:
                    setElementList(prev => [...prev, new NumberFormField(getUniqueId(), "")])
                    break;
                case FieldTypeEnum.PHONE: {
                    const phoneInstance = new TextFormField(getUniqueId(), "");
                    phoneInstance.textType = TextTypeEnum.PHONE;
                    setElementList(prev => [...prev, phoneInstance])
                    break;
                }
                case FieldTypeEnum.URL: {
                    const urlInstance = new TextFormField(getUniqueId(), "");
                    urlInstance.textType = TextTypeEnum.URL;
                    setElementList(prev => [...prev, urlInstance])
                    break;
                }
                case FieldTypeEnum.TIME:
                    setElementList(prev => [...prev, new TimeFormField(getUniqueId(), "")])
                    break;
                case FieldTypeEnum.DATE:
                    setElementList(prev => [...prev, new DateFormField(getUniqueId(), "")])
                    break;
                case FieldTypeEnum.SELECT:
                    setElementList(prev => [
                        ...prev, 
                        new SelectFormField(getUniqueId(), "", [])
                    ])
                    break;
                case FieldTypeEnum.HIDDEN:
                    setElementList(prev => [
                        ...prev, 
                        new HiddenFormField(getUniqueId())
                    ])
                    break;
                default:
                    setElementList(prev => [...prev, new TextFormField(getUniqueId(), "Case Default")])
                    break;
            }
        }
    }

    const value: BuilderContextType = {
        createElement,
        elementList,
        removeById,
        removeByIndex,
        updateProperties,
    };

    return (
        <BuilderContext.Provider value={value}>
            {children}
        </BuilderContext.Provider>
    )
}

export default FormBuilderProvider