import type { FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const HiddenFieldFormSchema = z.object({
    name: NoneEmptyStringSchema("name is required"),
    value: NoneEmptyStringSchema("unique value is required"),
});

export type TypeHiddenFieldFormSchema = z.infer<typeof HiddenFieldFormSchema>;

export const useHiddenFieldPropertiesForm = () => {

    const {
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<TypeHiddenFieldFormSchema>({
        resolver: zodResolver(HiddenFieldFormSchema),
    });

    const fields: FormField<TypeHiddenFieldFormSchema>[] = [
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
            errorMessage: errors.value?.message,
            hasError: !!errors.value?.message,
            label: "Unique Value",
            name: "value",
            register,
            type: "text"
        },
    ];

    return {
        fields,
        handleSubmit,
    }
}