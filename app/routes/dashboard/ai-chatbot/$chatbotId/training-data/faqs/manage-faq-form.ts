import type { FAQType } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/faqs/resources";
import type { FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { useLocationState } from "r3-utils/hooks";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const FAQFormSchema = z.object({
    answer: NoneEmptyStringSchema("answer"),
    question: NoneEmptyStringSchema("question"),
});

export type FAQFormType = z.infer<typeof FAQFormSchema>;

export const useManageFAQForm = () => {
    const activeFAQ = useLocationState<FAQType>();
    const {
        handleSubmit,
        register,
        formState: { errors },
        reset,
    } = useForm<FAQFormType>({
        defaultValues: {
            answer: activeFAQ?.answer,
            question: activeFAQ?.question,
        },
        resolver: zodResolver(FAQFormSchema),
    });

    console.log("errors", errors);

    const fields: FormField<FAQFormType>[] = [
        {
            hasError: !!errors.answer?.message,
            name: "question",
            placeholder: "Enter your question",
            register,
        },
        {
            hasError: !!errors.answer?.message,
            inputType: "textarea",
            name: "answer",
            placeholder: "Enter your question answer description",
            register,
        },
    ];

    return { fields, handleSubmit, reset };
};
