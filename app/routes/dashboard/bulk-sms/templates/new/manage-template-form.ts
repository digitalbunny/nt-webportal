import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { TypeTemplate } from "~/routes/dashboard/bulk-sms/templates/resources";
import { useForm } from "react-hook-form";
import { useLocationState } from "r3-utils/hooks";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const TemplateFormSchema = z.object({
    message: NoneEmptyStringSchema("message"),
    title: NoneEmptyStringSchema("title").max(10),
});

export type TypeTemplateForm = z.infer<typeof TemplateFormSchema>;

// ------------ end validation schema -------------

export default function useManageTemplateForm() {
    const activeTemplate = useLocationState<TypeTemplate>();

    const {
        handleSubmit,
        register,
        reset,
        formState: { errors },
    } = useForm<TypeTemplateForm>({
        defaultValues: activeTemplate && {
            message: activeTemplate.message,
            title: activeTemplate.title,
        },
        resolver: zodResolver(TemplateFormSchema),
    });

    console.log(errors);

    const fields: FormField<TypeTemplateForm>[] = [
        {
            errorMessage: errors.title?.message,
            hasError: !!errors.title?.message,
            label: "Template Name",
            name: "title",
            placeholder: "Enter template name",
            register,
            type: "text",
        },
        {
            errorMessage: errors.message?.message,
            hasError: !!errors.message?.message,
            inputType: "textarea",
            label: "Message",
            name: "message",
            placeholder:
                "Type your message here, to inject content use tag, e.g. Hello {NAME}",
            register,
            rows: 6,
        },
    ];

    return {
        fields,
        handleSubmit,
        isEditing: !!activeTemplate,
        reset,
    };
}
