import type { FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const TextFormSchema = z.object({
    text: NoneEmptyStringSchema("text"),
});

export type TextFormType = z.infer<typeof TextFormSchema>;

export const useManageTextForm = () => {
    const {
        handleSubmit,
        register,
        control,
        formState: { errors },
    } = useForm<TextFormType>({
        resolver: zodResolver(TextFormSchema),
    });

    const fields: FormField<TextFormType>[] = [
        {
            control,
            hasError: !!errors.text?.message,
            inputType: "textarea",
            name: "text",
            placeholder: "Enter text...",
            register,
        },
    ];

    return { fields, handleSubmit };
};
