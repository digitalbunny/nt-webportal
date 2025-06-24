import type { FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { UserIcon } from "@heroicons/react/16/solid";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const FormInputSchema = z.object({
    checkbox: NoneEmptyStringSchema("checkbox"),
    combobox: NoneEmptyStringSchema("combobox"),
    comboboxMultiSelect: NoneEmptyStringSchema("combobox multi select"),
    richText: NoneEmptyStringSchema("rich text"),
    select: NoneEmptyStringSchema("select"),
    text: NoneEmptyStringSchema("texts"),
    textCurrency: NoneEmptyStringSchema("text currency"),
    textDate: NoneEmptyStringSchema("text date"),
    textPhoneNumber: NoneEmptyStringSchema("text with prefix"),
    textWithPrefix: NoneEmptyStringSchema("text with prefix"),
    textarea: NoneEmptyStringSchema("textarea"),
});

export type FormInputProps = z.infer<typeof FormInputSchema>;

const useManageFormInputs = () => {
    const {
        control,
        handleSubmit,
        formState: { errors },
        register,
        reset,
    } = useForm<FormInputProps>({
        resolver: zodResolver(FormInputSchema),
    });

    const options = [
        { label: "Option 1", selected: false, value: 1 },
        { label: "Option 2", selected: false, value: 2 },
        { label: "Option 3", selected: false, value: 3 },
        { label: "Option 4", selected: false, value: 4 },
        { label: "Option 5", selected: false, value: 5 },
        { label: "Option 6", selected: false, value: 6 },
        { label: "Option 7", selected: false, value: 7 },
    ];

    const fields: FormField<FormInputProps>[] = [
        {
            errorMessage: errors.text?.message,
            hasError: !!errors.text?.message,
            label: "Text Input Basic",
            name: "text",
            placeholder: "Text Field Input",
            register,
        },
        {
            errorMessage: errors.textWithPrefix?.message,
            hasError: !!errors.textWithPrefix?.message,
            inputType: "textInput",
            label: "Text With Prefix",
            name: "textWithPrefix",
            placeholder: "Text with prefix field input",
            prefixcomponent: UserIcon,
            register,
            type: "with-prefix",
        },
        {
            control,
            errorMessage: errors.textDate?.message,
            hasError: !!errors.textDate?.message,
            label: "Date Input",
            name: "textDate",
            placeholder: "Date Field Input",
            register,
            type: "date",
        },
        {
            control,
            errorMessage: errors.textCurrency?.message,
            hasError: !!errors.textCurrency?.message,
            label: "Currency Input",
            name: "textCurrency",
            placeholder: "Text Field Currency Input",
            register,
            type: "currency",
        },
        {
            control,
            errorMessage: errors.textCurrency?.message,
            hasError: !!errors.textCurrency?.message,
            label: "Phone Number",
            name: "textPhoneNumber",
            placeholder: "",
            register,
            type: "phone",
        },
        {
            control,
            errorMessage: errors.select?.message,
            hasError: !!errors.select?.message,
            inputType: "select",
            label: "Select Field",
            name: "select",
            options: options,
            placeholder: "Select Input",
            register,
        },
        {
            control,
            errorMessage: errors.combobox?.message,
            hasError: !!errors.combobox?.message,
            inputType: "combobox",
            label: "Combobox Input",
            name: "combobox",
            options: options,
            placeholder: "Combobox Input",
            register,
        },
        {
            control,
            errorMessage: errors.comboboxMultiSelect?.message,
            hasError: !!errors.comboboxMultiSelect?.message,
            inputType: "combobox",
            label: "Combobox Multi Select Input",
            multiselect: true,
            name: "comboboxMultiSelect",
            options: options,
            placeholder: "Combobox Multi-select Input",
            register,
        },
        {
            errorMessage: errors.textarea?.message,
            hasError: !!errors.textarea?.message,
            inputType: "textarea",
            label: "Text Area",
            name: "textarea",
            placeholder: "Text Area Input",
            register,
        },
        {
            control,
            errorMessage: errors.richText?.message,
            hasError: !!errors.richText?.message,
            inputType: "textarea-rich",
            label: "Rich Text Area",
            name: "richText",
            placeholder: "Rich Text Area",
            register,
        },
    ];
    return { control, fields, handleSubmit, reset };
};

export default useManageFormInputs;
