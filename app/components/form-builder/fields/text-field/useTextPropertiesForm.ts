import { CommonFieldFormSchema } from "~/components/form-builder/fields/common";
import type { FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const TextFieldFormSchema = CommonFieldFormSchema.extend({
    maxlength: z.coerce.number().optional(),
    minlength: z.coerce.number().optional(),
    placeholder: z.string().optional(),
    type: NoneEmptyStringSchema("text type"),
});

export type TypeTextFieldFormSchema = z.infer<typeof TextFieldFormSchema>;

export const useTextFieldPropertiesForm = () => {

    const {
        control,
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<TypeTextFieldFormSchema>({
        defaultValues: {
            required: false,
        },
        resolver: zodResolver(TextFieldFormSchema),
    });

    const textTypeOptions = ["text", "email", "password", "url"].map((el) => ({
        label: el.toLocaleUpperCase(),
        value: el,
    }));

    const fields: FormField<TypeTextFieldFormSchema>[] = [
        {
            errorMessage: errors.name?.message,
            hasError: !!errors.name?.message,
            label: "Field Name",
            name: "name",
            placeholder: "e.g. unique field name",
            register,
            type: "text",
        },
        {
            errorMessage: errors.label?.message,
            hasError: !!errors.label?.message,
            label: "Field Label",
            name: "label",
            placeholder: "e.g. Full Name",
            register,
            type: "text",
        },
        {
            errorMessage: errors.placeholder?.message,
            hasError: !!errors.placeholder?.message,
            label: "Placeholder",
            name: "placeholder",
            placeholder: "A helper text to the selected field",
            register,
            type: "text",
        },
        {
            errorMessage: errors.minlength?.message,
            hasError: !!errors.minlength?.message,
            label: "Mininimum Length",
            name: "minlength",
            register,
            type: "number"
        },
        {
            errorMessage: errors.maxlength?.message,
            hasError: !!errors.maxlength?.message,
            label: "Maximum Length",
            name: "maxlength",
            register,
            type: "number"
        },
        {
            control,
            errorMessage: errors.type?.message,
            hasError: !!errors.type?.message,
            inputType: "select",
            label: "Text Type",
            name: "type",
            options: textTypeOptions,
            register,
        },
        {
            control,
            errorMessage: errors.required?.message,
            hasError: !!errors.required?.message,
            inputType: "checkbox",
            label: "Is Field Mandatory",
            name: "required",
            register,
        },
    ];

    return {
        fields,
        handleSubmit,
    }
}