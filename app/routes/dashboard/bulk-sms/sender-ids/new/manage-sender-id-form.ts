import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { TypeSenderId } from "~/routes/dashboard/bulk-sms/sender-ids/resources";
import { useForm } from "react-hook-form";
import { useLocationState } from "r3-utils/hooks";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const SenderIdFormSchema = z.object({
    access: z.coerce
        .number({
            message: "access must be a number",
        })
        .min(1)
        .max(2),
    description: NoneEmptyStringSchema("description"),
    name: NoneEmptyStringSchema("name").min(4).max(11),
    sampleText: NoneEmptyStringSchema("sampleText"),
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
        getValues,
        setValue,
    } = useForm<TypeSenderIdForm>({
        defaultValues: {
            access: activeSenderId?.access.value,
            description: activeSenderId?.description,
            name: activeSenderId?.name,
            sampleText: activeSenderId?.sample,
        },
        resolver: zodResolver(SenderIdFormSchema),
    });

    console.log(errors);
    console.log("values", getValues());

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
            hasError: !!errors.description?.message,
            label: "Description",
            name: "description",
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
                { label: "Public", value: 1 },
                { label: "Private", value: 2 },
            ],
            placeholder: "Select sender id access type",
            register,
        },
        {
            hasError: !!errors.sampleText?.message,
            inputType: "textarea",
            label: "Sample Text",
            name: "sampleText",
            register,
        },
    ];

    return { fields, handleSubmit, isEditing: !!activeSenderId, setValue };
}
