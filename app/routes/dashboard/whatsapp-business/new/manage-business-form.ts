import type { FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const WhatsappBusinessFormSchema = z.object({
    companyName: NoneEmptyStringSchema("company name"),
    contactPhoneNumber: NoneEmptyStringSchema("phone number"),
    logo: NoneEmptyStringSchema("logo").optional(),
    name: NoneEmptyStringSchema("business name"),
    phoneNumber: NoneEmptyStringSchema("phone number"),
});
export type WhatsappBusinessFormType = z.infer<
    typeof WhatsappBusinessFormSchema
>;

export const useManageBusinessForm = () => {
    const {
        handleSubmit,
        register,
        control,
        formState: { errors },
    } = useForm<WhatsappBusinessFormType>({
        resolver: zodResolver(WhatsappBusinessFormSchema),
    });

    const fields: FormField<WhatsappBusinessFormType>[] = [
        {
            control,
            errorMessage: errors.logo?.message,
            hasError: !!errors.logo?.message,
            inputType: "avatar-input",
            label: "Upload your business logo",
            name: "logo",
            register,
            wrapperClassName: "col-span-2",
        },
        {
            errorMessage: errors.name?.message,
            hasError: !!errors.name?.message,
            label: "Business Name",
            name: "name",
            placeholder: "Enter your business name",
            register,
            wrapperClassName: "col-span-2",
        },
        {
            errorMessage: errors.companyName?.message,
            hasError: !!errors.companyName?.message,
            label: "Company Name",
            name: "companyName",
            placeholder: "Enter your Company's name",
            register,
            wrapperClassName: "col-span-2",
        },
        {
            errorMessage: errors.phoneNumber?.message,
            hasError: !!errors.phoneNumber?.message,
            label: "Whatsapp Business Phone Number",
            name: "phoneNumber",
            placeholder: "Enter your business phone number",
            register,
        },
        {
            errorMessage: errors.contactPhoneNumber?.message,
            hasError: !!errors.contactPhoneNumber?.message,
            label: "Contact Phone",
            name: "contactPhoneNumber",
            placeholder: "Enter your contact phone number ",
            register,
        },
    ];

    return { fields, handleSubmit };
};
