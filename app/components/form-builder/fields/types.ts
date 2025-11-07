import type { FieldValues, UseFormHandleSubmit } from "react-hook-form";
import { type TypeNumberFieldFormSchema, useNumberFieldPropertiesForm } from "~/components/form-builder/fields/number-field/useNumberPropertiesForm";
import { FieldTypeEnum } from "~/components/form-builder/types";
import type { FormField } from "~/utils/render-form-field";
// import type { TypeCommonFieldFormSchema } from "~/components/form-builder/fields/common";
import { type TypeDateFieldFormSchema, useDateFieldPropertiesForm } from "~/components/form-builder/fields/date-field/useDatePropertiesForm";
import { type TypeHiddenFieldFormSchema, useHiddenFieldPropertiesForm } from "~/components/form-builder/fields/hidden-field/useHiddenPropertiesForm";
import { type TypeSelectFieldFormSchema, useSelectFieldPropertiesForm } from "~/components/form-builder/fields/select-field/useSelectPropertiesForm";
import { type TypeTextAreaFieldFormSchema, useTextAreaFieldPropertiesForm } from "~/components/form-builder/fields/text-area-field/useTextAreaProperiesForm";
import { type TypeTextFieldFormSchema, useTextFieldPropertiesForm } from "~/components/form-builder/fields/text-field/useTextPropertiesForm";
import { type TypeTimeFieldFormSchema, useTimeFieldPropertiesForm } from "~/components/form-builder/fields/time-field/useTimePropertiesForm";


type FormHookReturn<T extends FieldValues = FieldValues> = {
    fields: FormField<T>[];
    handleSubmit: UseFormHandleSubmit<T, FieldValues>
};

type FieldSchemaMap = {
    [FieldTypeEnum.NUMBER]: TypeNumberFieldFormSchema,
    [FieldTypeEnum.VARCHAR]: TypeTextFieldFormSchema,
    [FieldTypeEnum.URL]: TypeTextFieldFormSchema,
    [FieldTypeEnum.TEXT]: TypeTextAreaFieldFormSchema,
    [FieldTypeEnum.SELECT]: TypeSelectFieldFormSchema,
    [FieldTypeEnum.DATE]: TypeDateFieldFormSchema,
    [FieldTypeEnum.TIME]: TypeTimeFieldFormSchema,
    [FieldTypeEnum.RANGE]: TypeTextAreaFieldFormSchema,
    [FieldTypeEnum.PHONE]: TypeTextAreaFieldFormSchema,
    [FieldTypeEnum.HIDDEN]: TypeHiddenFieldFormSchema,
    [FieldTypeEnum.FILE]: TypeTextAreaFieldFormSchema,
};

type FormHookRegistry = {
    [K in keyof FieldSchemaMap]: () => FormHookReturn<FieldSchemaMap[K]>;
};

const PropertiesFormRegistry: FormHookRegistry = {
    [FieldTypeEnum.NUMBER]: useNumberFieldPropertiesForm,
    [FieldTypeEnum.SELECT]: useSelectFieldPropertiesForm,
    [FieldTypeEnum.VARCHAR]: useTextFieldPropertiesForm,
    [FieldTypeEnum.URL]: useTextFieldPropertiesForm,
    [FieldTypeEnum.TEXT]: useTextAreaFieldPropertiesForm,
    [FieldTypeEnum.DATE]: useDateFieldPropertiesForm,
    [FieldTypeEnum.TIME]: useTimeFieldPropertiesForm,
    [FieldTypeEnum.RANGE]: useTextAreaFieldPropertiesForm,
    [FieldTypeEnum.PHONE]: useTextAreaFieldPropertiesForm,
    [FieldTypeEnum.HIDDEN]: useHiddenFieldPropertiesForm,
    [FieldTypeEnum.FILE]: useTextAreaFieldPropertiesForm,
}

export default PropertiesFormRegistry
