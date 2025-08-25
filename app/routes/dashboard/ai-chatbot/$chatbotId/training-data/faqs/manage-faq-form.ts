import type { FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const FAQFormSchema = z.object({
    answer: NoneEmptyStringSchema("answer"),
    question: NoneEmptyStringSchema("question"),
});

export type FAQFormType = z.infer<typeof FAQFormSchema>;

export const useManageFAQForm = () => {
    const {
        handleSubmit,
        register,
        control,
        formState: { errors },
    } = useForm<FAQFormType>({
        resolver: zodResolver(FAQFormSchema),
    });

    const fields: FormField<FAQFormType>[] = [
        {
            control,
            hasError: !!errors.answer?.message,
            name: "question",
            placeholder: "Enter your question",
            register,
        },
        {
            control,
            hasError: !!errors.answer?.message,
            inputType: "textarea",
            name: "answer",
            placeholder: "Enter your question answer description",
            register,
        },
    ];

    return { fields, handleSubmit };
};
