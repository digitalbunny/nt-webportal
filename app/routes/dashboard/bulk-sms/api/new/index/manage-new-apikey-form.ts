import type { ApiTokenType } from "~/routes/dashboard/bulk-sms/api/resources";
import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { useLocationState } from "r3-utils/hooks";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const ApiKeyFormSchema = z.object({
    description: NoneEmptyStringSchema("description"),
    name: NoneEmptyStringSchema("name"),
});

export type ApiKeyFormType = z.infer<typeof ApiKeyFormSchema>;

// ------------ end validation schema -------------

export default function useManageApiKeyForm() {
    const activeApiKey = useLocationState<ApiTokenType>();

    const {
        control,
        handleSubmit,
        register,
        formState: { errors },
        watch,
    } = useForm<ApiKeyFormType>({
        defaultValues: activeApiKey && {
            name: activeApiKey.name,
        },
        resolver: zodResolver(ApiKeyFormSchema),
    });

    console.log(errors);

    const fields: FormField<ApiKeyFormType>[] = [
        {
            hasError: !!errors.name?.message,
            label: "Name",
            name: "name",
            placeholder: "My API Name",
            register,
            type: "text",
        },
        {
            hasError: !!errors.name?.message,
            inputType: "textarea",
            label: "Description",
            name: "description",
            placeholder: "Short description about the API",
            register,
            type: "text",
        },
    ];

    return { control, fields, handleSubmit, watch };
}
