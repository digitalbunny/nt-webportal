import { useEffect, useState } from "react";
import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { TypeSenderId } from "~/routes/dashboard/bulk-sms/sender-ids/resources";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const QuickSendFormSchema = z.object({
    content: NoneEmptyStringSchema("content"),
    recipient: z
        .string()
        .optional()
        .refine((val) => !val || /^\d+(,\d+)*$/.test(val), {
            message:
                "Recipients must contain only numbers separated by commas, no spaces",
        }),
    scheduledAt: NoneEmptyStringSchema("scheduleAt"),
    senderId: NoneEmptyStringSchema("sender id"),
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
        setValue,
        getValues,
        formState: { errors },
    } = useForm<TypeQuickSendForm>({
        defaultValues: {
            scheduledAt: "none",
        },
        resolver: zodResolver(QuickSendFormSchema),
    });

    const recipient = watch("recipient", undefined);
    const message = watch("content", "");
    const inputMessageCount = Math.ceil(message?.length / 160);
    const senderId = watch("senderId");

    const PUNGUZO_MESSAGE = `Habari,

This is a test message from Notify Africa, bulk SMS solution.

To learn more contact us through +255759818157 or visit https://notify.africa`;

    const [isSmsReadOnly, setIsSmsReadOnly] = useState(false);

    useEffect(() => {
        const numericSenderId = Number(senderId);
        const selectedSender = senderIds.find((s) => s.id === numericSenderId);
        if (selectedSender && selectedSender.name === "PUNGUZO") {
            setValue("content", PUNGUZO_MESSAGE);
            setIsSmsReadOnly(true);
        } else {
            setIsSmsReadOnly(false);
            if (getValues("content") === PUNGUZO_MESSAGE) {
                setValue("content", "");
            }
        }
    }, [senderId, senderIds, setValue, getValues]);

    const senderIdOptions = senderIds.map((el) => ({
        label: el.name,
        selected: false,
        value: el.id,
    }));

    const fields: FormField<TypeQuickSendForm>[] = [
        {
            errorMessage: errors.recipient?.message,
            hasError: !!errors.recipient?.message,
            label: "Send To",
            name: "recipient",
            placeholder: `Enter number start with 255`,
            register,
        },
        {
            errorMessage: errors.recipient?.message,
            hasError: !!errors.recipient?.message,
            inputType: "textarea",
            label: "Send To",
            name: "recipient",
            placeholder: `Enter number start with 255 and separate each with commas or use file`,
            register,
            rows: 4,
        },

        {
            control,
            hasError: !!errors.senderId?.message,
            inputType: "select",
            label: "Sender ID",
            name: "senderId",
            options: senderIdOptions,
            register,
        },
        {
            errorMessage: errors.content?.message,
            hasError: !!errors.content?.message,
            inputType: "textarea",
            label: "Message",
            name: "content",
            placeholder: "Write your message here",
            readOnly: isSmsReadOnly,
            register,
            rows: 6,
        },
    ];

    return {
        fields,
        handleSubmit,
        inputMessageCount,
        message,
        recipient,
        setError,
        setValue,
        watch,
    };
}
