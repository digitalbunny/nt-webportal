import type { FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { TRAINING_METHOD } from "~/routes/dashboard/ai-chatbot/new/new-chatbot/index";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const NewChatbotFormSchema = z.object({
    chatbot_name: NoneEmptyStringSchema("name"),
    created_by: NoneEmptyStringSchema("created_by"),
    files: z
        .custom<File>()
        .refine((file) => file instanceof File, "File is required")
        .optional(),
    type: NoneEmptyStringSchema("type").optional(),
    urls: z.string().optional(),
});

export type NewChatbotFormType = z.infer<typeof NewChatbotFormSchema>;

export const useManageNewChatBotForm = () => {
    const {
        control,
        handleSubmit,
        formState: { errors },
        getValues,
        register,
        watch,
    } = useForm<NewChatbotFormType>({
        defaultValues: {
            type: TRAINING_METHOD.URL,
        },
        resolver: zodResolver(NewChatbotFormSchema),
    });

    console.log(["=====errors"], errors);

    const fields: FormField<NewChatbotFormType>[] = [
        {
            errorMessage: errors.chatbot_name?.message,
            hasError: !!errors.chatbot_name?.message,
            label: "Chatbot Name",
            name: "chatbot_name",
            placeholder: "Enter you Chatbot's name",
            register,
        },
        {
            errorMessage: errors.chatbot_name?.message,
            hasError: !!errors.chatbot_name?.message,
            label: "Created By",
            name: "created_by",
            placeholder: "Enter who created the chatbot",
            register,
        },
        {
            errorMessage: errors.urls?.message,
            hasError: !!errors.urls?.message,
            label: "The Website url",
            name: "urls",
            placeholder: "Enter a valid url",
            register,
        },
    ];

    return { control, fields, getValues, handleSubmit, watch };
};
