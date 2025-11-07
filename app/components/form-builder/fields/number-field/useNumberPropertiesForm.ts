import { CommonFieldFormSchema } from "~/components/form-builder/fields/common";
import type { FormField } from "~/utils/render-form-field";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
// import { NoneEmptyStringSchema } from "r3-utils/zod-common";

export const NumberFieldFormSchema = CommonFieldFormSchema.extend({
    max: z.coerce.number().optional(),
    min: z.coerce.number().optional(),
    step: z.coerce.number().optional(),
});

export type TypeNumberFieldFormSchema = z.infer<typeof NumberFieldFormSchema>;

export const useNumberFieldPropertiesForm = () => {

    const {
        control,
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<TypeNumberFieldFormSchema>({
        defaultValues: {
            required: false,
        },
        resolver: zodResolver(NumberFieldFormSchema),
    });

    const fields: FormField<TypeNumberFieldFormSchema>[] = [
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
            label: "Mininimum Value",
            name: "min",
            register,
            type: "number"
        },
        {
            errorMessage: errors.max?.message,
            hasError: !!errors.max?.message,
            label: "Maximum Value",
            name: "max",
            register,
            type: "number"
        },
        {
            errorMessage: errors.step?.message,
            hasError: !!errors.step?.message,
            label: "Incremental Step",
            name: "step",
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