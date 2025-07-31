import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { TypeContact } from "~/routes/dashboard/contacts/all/resources";
import { useForm } from "react-hook-form";
import { useLocationState } from "r3-utils/hooks";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const ContactFormSchema = z.object({
    email: NoneEmptyStringSchema("email").email(),
    lastName: NoneEmptyStringSchema("last name"),
    phoneNumber: NoneEmptyStringSchema("last name"),
    roleId: NoneEmptyStringSchema("first name"),
});

export type TypeContactForm = z.infer<typeof ContactFormSchema>;

// ------------ end validation schema -------------

export default function useManageContactForm() {
    const activeContact = useLocationState<TypeContact>();

    const {
        handleSubmit,
        register,
        control,
        formState: { errors },
    } = useForm<TypeContactForm>({
        defaultValues: activeContact && {
            email: activeContact.email,
            lastName: activeContact.names.split(" ")[1] ?? "",
            phoneNumber: activeContact.number,
            roleId: activeContact.names.split(" ")[0],
        },
        resolver: zodResolver(ContactFormSchema),
    });

    const fields: FormField<TypeContactForm>[] = [
        {
            hasError: !!errors.roleId?.message,
            label: "First Name",
            name: "roleId",
            placeholder: "e.g. Janeth",
            register,
            type: "text",
        },
        {
            hasError: !!errors.lastName?.message,
            label: "Last Name",
            name: "lastName",
            placeholder: "e.g. Mdee",
            register,
        },
        {
            control,
            hasError: !!errors.phoneNumber?.message,
            label: "Phone Number",
            name: "phoneNumber",
            register,
            type: "phone",
        },
        {
            hasError: !!errors.email?.message,
            label: "Email",
            name: "email",
            placeholder: "e.g. janeth.mdee@yahoo.co.uk",
            register,
            type: "email",
        },
    ];

    return { fields, handleSubmit, isEditing: !!activeContact };
}
