import { type FormField } from "~/utils/render-form-field";
import type { TypeContactGroup } from "~/routes/dashboard/bulk-sms/contacts/groups/resources";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const ContactImportFormSchema = z.object({
    group_id: z.coerce
        .number({
            message: "group is required",
        })
        .optional()
        .nullable(),
    skip_duplicates: z
        .boolean({
            message: "skip is required",
        })
        .optional(),
});

export type TypeContactImportForm = z.infer<typeof ContactImportFormSchema>;

// ------------ end validation schema -------------

type Props = {
    contactGroups: TypeContactGroup[];
};

export default function useManageContactImportForm({ contactGroups }: Props) {
    const {
        handleSubmit,
        register,
        control,
        formState: { errors },
    } = useForm<TypeContactImportForm>({
        defaultValues: {
            skip_duplicates: false,
        },
        resolver: zodResolver(ContactImportFormSchema),
    });

    const contactGroupOptions = contactGroups.map((el) => ({
        label: el.name,
        selected: false,
        value: el.id,
    }));

    const fields: FormField<TypeContactImportForm>[] = [
        {
            control,
            errorMessage: errors.group_id?.message,
            hasError: !!errors.group_id?.message,
            inputType: "select",
            label: "Add your contact to the group",
            name: "group_id",
            options: contactGroupOptions,
            register,
        },
        {
            control,
            errorMessage: errors.skip_duplicates?.message,
            hasError: !!errors.skip_duplicates?.message,
            inputType: "checkbox",
            label: "Skip duplicates contacts",
            name: "skip_duplicates",
            register,
        },
    ];

    return { fields, handleSubmit };
}
