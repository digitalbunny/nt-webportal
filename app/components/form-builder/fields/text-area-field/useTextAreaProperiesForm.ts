import { CommonFieldFormSchema } from "~/components/form-builder/fields/common";
import type { FormField } from "~/utils/render-form-field";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const TextAreaFieldFormSchema = CommonFieldFormSchema.extend({
    cols: z.coerce.number().optional(),
    maxlength: z.coerce.number().optional(),
    minlength: z.coerce.number().optional(),
    placeholder: z.string().optional(),
    rows: z.coerce.number().optional(),
});

export type TypeTextAreaFieldFormSchema = z.infer<typeof TextAreaFieldFormSchema>;

export const useTextAreaFieldPropertiesForm = () => {

    const {
        control,
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<TypeTextAreaFieldFormSchema>({
        defaultValues: {
            required: false,
        },
        resolver: zodResolver(TextAreaFieldFormSchema),
    });

    const fields: FormField<TypeTextAreaFieldFormSchema>[] = [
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
            errorMessage: errors.rows?.message,
            hasError: !!errors.rows?.message,
            label: "Number of rows",
            name: "rows",
            register,
            type: "number"
        },
        {
            control,
            errorMessage: errors.required?.message,
            hasError: !!errors.required?.message,
            inputType: "checkbox",
            label: "Is Field Mandatory",
            name: "required",            
        },
    ];

    return {
        fields,
        handleSubmit,
    }
}