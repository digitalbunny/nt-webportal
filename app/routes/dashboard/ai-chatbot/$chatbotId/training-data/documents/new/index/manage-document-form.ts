import type { DocumentType } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/documents/resources";
import { useForm } from "react-hook-form";
import { useLocationState } from "r3-utils/hooks";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const DocumentFormSchema = z.object({
    files: z
        .custom<File>()
        .refine((file) => file instanceof File, "File is required")
        .optional(),
});

export type DocumentFormType = z.infer<typeof DocumentFormSchema>;

// ------------ end validation schema -------------

export default function useManageDocumentForm() {
    const activeContactGroup = useLocationState<DocumentType>();

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<DocumentFormType>({
        // defaultValues: activeContactGroup && {
        //   parsingInstructions: activeContactGroup.description,
        //   name: activeContactGroup.name,
        // },
        resolver: zodResolver(DocumentFormSchema),
    });

    return {
        control,
        formState: { errors },
        handleSubmit,
        isEditing: !!activeContactGroup,
    };
}
