import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { TypeContactGroup } from "~/routes/dashboard/bulk-sms/contacts/groups/resources";
import { useForm } from "react-hook-form";
import { useLocationState } from "r3-utils/hooks";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const GroupFormSchema = z.object({
    description: z
        .string()
        .min(1, { message: "Description field should not be empty" }),
    name: NoneEmptyStringSchema("name").max(40),
});

export type TypeGroupForm = z.infer<typeof GroupFormSchema>;

// ------------ end validation schema -------------

export default function useManageGroupForm() {
    const activeContactGroup = useLocationState<TypeContactGroup>();

    const {
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<TypeGroupForm>({
        defaultValues: activeContactGroup && {
            description: activeContactGroup.description,
            name: activeContactGroup.name,
        },
        resolver: zodResolver(GroupFormSchema),
    });

    const fields: FormField<TypeGroupForm>[] = [
        {
            errorMessage: errors.name?.message,
            hasError: !!errors.name?.message,
            label: "Group Name",
            name: "name",
            placeholder: "Enter yout group name",
            register,
            type: "text",
        },
        {
            errorMessage: errors.description?.message,
            hasError: !!errors.description?.message,
            inputType: "textarea",
            label: "Description",
            name: "description",
            placeholder: "Type your group description here",
            register,
            rows: 6,
        },
    ];

    return { fields, handleSubmit, isEditing: !!activeContactGroup };
}
