import { CommonFieldFormSchema } from "~/components/form-builder/fields/common";
import type { FormField } from "~/utils/render-form-field";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// import { NoneEmptyStringSchema } from "r3-utils/zod-common";

export const SelectFieldFormSchema = CommonFieldFormSchema.extend({
    options: z.array(
        z.object({
            label: z.string(),
            value: z.coerce.number(),
        })
    ),
});

export type TypeSelectFieldFormSchema = z.infer<typeof SelectFieldFormSchema>;

export const useSelectFieldPropertiesForm = () => {

    const {
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<TypeSelectFieldFormSchema>({
        defaultValues: {
            required: false,
        },
        resolver: zodResolver(SelectFieldFormSchema),
    });

    const fields: FormField<TypeSelectFieldFormSchema>[] = [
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