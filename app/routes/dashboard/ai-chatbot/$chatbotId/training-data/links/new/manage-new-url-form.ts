import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const LinkFormSchema = z.object({
    //parsingInstructions: NoneEmptyStringSchema("parsingInstructions"),
    urls: NoneEmptyStringSchema("websiteUrl"),
});

export type LinkFormType = z.infer<typeof LinkFormSchema>;

// ------------ end validation schema -------------

export default function useManageLinkForm() {
    const {
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<LinkFormType>({
        resolver: zodResolver(LinkFormSchema),
    });

    const fields: FormField<LinkFormType>[] = [
        {
            errorMessage: errors.urls?.message,
            hasError: !!errors.urls?.message,
            label: "The new website url",
            name: "urls",
            placeholder: "Enter a valid url",
            register,
            type: "text",
        },
        // {
        //   errorMessage: errors.parsingInstructions?.message,
        //   hasError: !!errors.parsingInstructions?.message,
        //   inputType: "textarea",
        //   label: "Parsing Instructions",
        //   name: "parsingInstructions",
        //   placeholder: "Enter parsing instructions",
        //   register,
        //   rows: 6,
        // },
    ];

    return { fields, handleSubmit };
}
