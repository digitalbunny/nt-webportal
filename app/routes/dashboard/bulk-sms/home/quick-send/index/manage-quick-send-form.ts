import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { TypeSenderId } from "~/routes/dashboard/bulk-sms/sender-ids/resources";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const QuickSendFormSchema = z.object({
    recipients: z
        .string()
        .optional()
        .refine((val) => !val || /^\d+(,\d+)*$/.test(val), {
            message:
                "Recipients must contain only numbers separated by commas, no spaces",
        }),
    schedule: NoneEmptyStringSchema("schedule"),
    sender_id: NoneEmptyStringSchema("sender id"),
    sms: NoneEmptyStringSchema("message"),
});

export type TypeQuickSendForm = z.infer<typeof QuickSendFormSchema>;

// ------------ end validation schema -------------

type Props = {
    senderIds: TypeSenderId[];
};

export default function useManageQuickSendForm({ senderIds }: Props) {
    const {
        handleSubmit,
        register,
        control,
        setError,
        watch,
        formState: { errors },
    } = useForm<TypeQuickSendForm>({
        defaultValues: {
            schedule: "none",
        },
        resolver: zodResolver(QuickSendFormSchema),
    });

    const recipients = watch("recipients", undefined);
    const message = watch("sms", "");
    const inputMessageCount = Math.ceil(message?.length / 160);

    const senderIdOptions = senderIds.map((el) => ({
        label: el.name,
        selected: false,
        value: el.id,
    }));

    const fields: FormField<TypeQuickSendForm>[] = [
        {
            errorMessage: errors.recipients?.message,
            hasError: !!errors.recipients?.message,
            inputType: "textarea",
            label: "Send To",
            name: "recipients",
            placeholder: `Enter number start with 255 and separate each with commas or use file`,
            register,
            rows: 4,
        },
        {
            errorMessage: errors.schedule?.message,
            hasError: !!errors.schedule?.message,
            hidden: true,
            label: "schedule",
            name: "schedule",
            register,
            type: "text",
        },
        {
            control,
            hasError: !!errors.sender_id?.message,
            inputType: "select",
            label: "Sender ID",
            name: "sender_id",
            options: senderIdOptions,
            register,
        },
        {
            errorMessage: errors.sms?.message,
            hasError: !!errors.sms?.message,
            inputType: "textarea",
            label: "Message",
            name: "sms",
            placeholder: "Write your message here",
            register,
            rows: 6,
        },
    ];

    return {
        fields,
        handleSubmit,
        inputMessageCount,
        message,
        recipients,
        setError,
    };
}

// Say Hi to quick send via contact upload
