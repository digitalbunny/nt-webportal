import { type FormField } from "~/utils/render-form-field";
import type { FormType } from "~/routes/dashboard/forms/resources";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { useLocationState } from "r3-utils/hooks";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const NewFormSchema = z.object({
    description: NoneEmptyStringSchema("description"),
    name: NoneEmptyStringSchema("name"),
});

export type NewFormType = z.infer<typeof NewFormSchema>;

// ------------ end validation schema -------------

export default function useManageNewForm() {
    const activeForm = useLocationState<FormType>();

    const {
        control,
        handleSubmit,
        register,
        formState: { errors },
        watch,
    } = useForm<NewFormType>({
        defaultValues: activeForm && {
            description: "",
            name: activeForm.name,
        },
        resolver: zodResolver(NewFormSchema),
    });

    console.log(errors);

    const fields: FormField<NewFormType>[] = [
        {
            hasError: !!errors.name?.message,
            label: "Name",
            name: "name",
            placeholder: "e.g. Subscription Form",
            register,
            type: "text",
        },
        {
            hasError: !!errors.name?.message,
            inputType: "textarea",
            label: "Description",
            name: "description",
            placeholder: "Short description about this form",
            register,
            type: "text",
        },
    ];

    return { control, fields, handleSubmit, watch };
}
