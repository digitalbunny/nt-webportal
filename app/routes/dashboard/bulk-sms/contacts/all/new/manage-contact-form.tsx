import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { TypeContact } from "~/routes/dashboard/bulk-sms/contacts/all/resources";
import { useForm } from "react-hook-form";
import { useGetContactGroups } from "~/routes/dashboard/bulk-sms/contacts/groups/resources";
import { useLocationState } from "r3-utils/hooks";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const ContactFormSchema = z.object({
    email: NoneEmptyStringSchema("email")
        .email({ message: "Invalid E-Mail" })
        .optional(),
    firstName: NoneEmptyStringSchema("first name"),
    groupIds: z.array(
        z.object({
            label: NoneEmptyStringSchema("label"),
            value: z.number(),
        })
    ),
    lastName: NoneEmptyStringSchema("last name"),
    phoneNumber: NoneEmptyStringSchema("phone Number"),
});

export type TypeContactForm = z.infer<typeof ContactFormSchema>;

// ------------ end validation schema -------------

export default function useManageContactForm() {
    const activeContact = useLocationState<TypeContact>();
    const { groups, isLoading } = useGetContactGroups();

    const defaultGroups = activeContact?.groups?.map((group) => ({
        label: group.name,
        value: group.id,
    }));

    const defaultGroupValues = defaultGroups?.map((group) => group.value);

    const {
        handleSubmit,
        register,
        control,
        getValues,
        formState: { errors },
    } = useForm<TypeContactForm>({
        defaultValues: activeContact && {
            email: activeContact.email ?? "",
            firstName: activeContact.names.split(" ")[0],
            groupIds: defaultGroups,
            lastName: activeContact.names.split(" ")[1] ?? "",
            phoneNumber: activeContact.number,
        },
        resolver: zodResolver(ContactFormSchema),
    });

    const groupsOptions = groups?.data.map((el) => ({
        label: `${el.name} (${el.contactCount} contacts)`,
        selected: false,
        value: el.id,
    }));

    console.log(errors);
    console.log(["=====,values"], getValues());

    const fields: FormField<TypeContactForm>[] = [
        {
            hasError: !!errors.firstName?.message,
            label: "First Name",
            name: "firstName",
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
        {
            control,
            defaultValue: defaultGroupValues,
            hasError: !!errors.groupIds?.message,
            inputType: "combobox",
            label: "Group",
            loading: isLoading,
            multiselect: true,
            name: "groupIds",
            options: groupsOptions,
            placeholder: "Groups",
            register,
        },
    ];

    return {
        fields,
        formState: { errors },
        handleSubmit,
        isEditing: !!activeContact,
    };
}
