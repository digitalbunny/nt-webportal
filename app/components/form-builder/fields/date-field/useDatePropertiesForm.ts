import { CommonFieldFormSchema } from "~/components/form-builder/fields/common";
import type { FormField } from "~/utils/render-form-field";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const DateFieldFormSchema = CommonFieldFormSchema.extend({
    max: z.string().optional(),
    min: z.string().optional(),
});

export type TypeDateFieldFormSchema = z.infer<typeof DateFieldFormSchema>;

export const useDateFieldPropertiesForm = () => {

    const {
        control,
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<TypeDateFieldFormSchema>({
        defaultValues: {
            required: false,
        },
        resolver: zodResolver(DateFieldFormSchema),
    });

    const fields: FormField<TypeDateFieldFormSchema>[] = [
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
            errorMessage: errors.min?.message,
            hasError: !!errors.min?.message,
            label: "Mininimum Date",
            name: "min",
            register,
            type: "date"
        },
        {
            errorMessage: errors.max?.message,
            hasError: !!errors.max?.message,
            label: "Maximum Date",
            name: "max",
            register,
            type: "date"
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