import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { TypeSenderId } from "~/routes/dashboard/sender-ids/resources";
import { useForm } from "react-hook-form";
import { useLocationState } from "r3-utils/hooks";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const SenderIdFormSchema = z.object({
    access: z.string().default("private").optional(),
    name: NoneEmptyStringSchema("name").min(4).max(11),
    purpose: NoneEmptyStringSchema("purpose"),
    sample: NoneEmptyStringSchema("sample"),
});

export type TypeSenderIdForm = z.infer<typeof SenderIdFormSchema>;

// ------------ end validation schema -------------

export default function useManageSenderIdForm() {
    const activeSenderId = useLocationState<TypeSenderId>();

    const {
        control,
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<TypeSenderIdForm>({
        defaultValues: activeSenderId
            ? {
                  access: activeSenderId.access,
                  name: activeSenderId.name,
                  purpose: activeSenderId.purpose,
                  sample: activeSenderId.sample,
              }
            : {
                  access: "private",
              },
        resolver: zodResolver(SenderIdFormSchema),
    });

    const fields: FormField<TypeSenderIdForm>[] = [
        {
            hasError: !!errors.name?.message,
            label: "Sender ID Name",
            name: "name",
            placeholder: "e.g. ACC News",
            register,
            type: "text",
        },
        {
            hasError: !!errors.purpose?.message,
            label: "Purpose",
            name: "purpose",
            placeholder: "e.g. For news and updates about our platform",
            register,
        },
        {
            control,
            hasError: !!errors.access?.message,
            inputType: "select",
            label: "Access",
            name: "access",
            options: [
                { label: "Public", value: "public" },
                { label: "Private", value: "private" },
            ],
            placeholder: "Select sender id access type",
        },
        {
            hasError: !!errors.sample?.message,
            inputType: "textarea",
            label: "Sample Text",
            name: "sample",
            register,
        },
    ];

    return { fields, handleSubmit, isEditing: !!activeSenderId };
}
