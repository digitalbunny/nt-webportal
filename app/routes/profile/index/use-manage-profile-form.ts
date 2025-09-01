import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { TypeProfile } from "~/routes/profile/resources";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const ProfileFormSchema = z.object({
    address: NoneEmptyStringSchema("address"),
    companyAddress: z.string().optional().optional(),
    companyEmail: NoneEmptyStringSchema("company email").optional(),
    companyName: NoneEmptyStringSchema("company name").optional(),
    companyPhone: NoneEmptyStringSchema("company phone").optional(),
    email: NoneEmptyStringSchema("email").email(),
    firstName: NoneEmptyStringSchema("first name").max(15),
    lastName: NoneEmptyStringSchema("last name").max(15),
    phone: NoneEmptyStringSchema("phone name"),
    profileImage: z.string().optional(),
    tinNumber: NoneEmptyStringSchema("tin").min(9),
    vatNumber: z.string().optional(),
});

export type TypeProfileForm = z.infer<typeof ProfileFormSchema>;

// ------------ end validation schema -------------

type ManageProfileFormProps = {
    profile?: TypeProfile;
};

export function useManageProfileForm({ profile }: ManageProfileFormProps) {
    const {
        handleSubmit,
        register,
        control,
        setValue,
        formState: { errors },
    } = useForm<TypeProfileForm>({
        resolver: zodResolver(ProfileFormSchema),
    });

    console.log(errors);

    const fullName = profile?.fullName || "";
    const [firstName = "", lastName = ""] = fullName.split(" ");

    useEffect(() => {
        if (profile) {
            setValue("address", profile?.address ?? "");
            setValue("profileImage", profile?.profileImage);
            setValue("companyAddress", profile?.companyAddress);
            setValue("companyName", profile?.companyName ?? "");
            setValue("companyPhone", profile?.companyPhone);
            setValue("companyEmail", profile?.companyEmail ?? "");
            setValue("email", profile?.email);
            setValue("firstName", firstName);
            setValue("lastName", lastName);
            setValue("phone", profile?.phone);
            setValue("tinNumber", profile?.tinNumber ?? "");
            setValue("vatNumber", profile?.vatNumber);
        }
    }, [profile]);

    const businessFields: FormField<TypeProfileForm>[] = [
        {
            defaultValue: profile?.companyName,
            hasError: !!errors.companyName?.message,
            label: "Company Name",
            name: "companyName",
            placeholder: "e.g. Spark Micro-Finance",
            register,
            type: "text",
        },
        {
            defaultValue: profile?.vatNumber,
            hasError: !!errors.vatNumber?.message,
            label: "VRN (Value Added Tax Registration Number)",
            name: "vatNumber",
            placeholder: "e.g.230115100",
            register,
        },
        {
            defaultValue: profile?.tinNumber,
            hasError: !!errors.tinNumber?.message,
            label: "TIN (Tax Identification Number)",
            name: "tinNumber",
            placeholder: "e.g. 100200100",
            register,
        },
        {
            defaultValue: profile?.companyAddress,
            hasError: !!errors.companyAddress?.message,
            label: "Company Address",
            name: "companyAddress",
            register,
            type: "text",
        },
        {
            defaultValue: profile?.companyPhone,
            hasError: !!errors.companyPhone?.message,
            label: "Company Phone",
            name: "companyPhone",
            register,
            type: "text",
        },
        {
            defaultValue: profile?.companyEmail,
            hasError: !!errors.companyEmail?.message,
            label: "Company Email",
            name: "companyEmail",
            register,
            type: "text",
        },
    ];

    const personalFields: FormField<TypeProfileForm>[] = [
        {
            defaultValue: firstName,
            hasError: !!errors.firstName?.message,
            label: "First Name",
            name: "firstName",
            placeholder: "e.g. Janeth",
            register,
            type: "text",
        },
        {
            defaultValue: lastName,
            hasError: !!errors.lastName?.message,
            label: "Last Name",
            name: "lastName",
            placeholder: "e.g. Mdee",
            register,
        },
        {
            control,
            defaultValue: profile?.profileImage,
            hasError: !!errors.profileImage?.message,
            inputType: "avatar-input",
            label: "Profile Picture",
            name: "profileImage",
            register,
        },
    ];

    const contactFields: FormField<TypeProfileForm>[] = [
        {
            defaultValue: profile?.email,
            disabled: true,
            hasError: !!errors.email?.message,
            label: "Email Address",
            name: "email",
            placeholder: "e.g. janeth.mdee@yahoo.co.uk",
            register,
            type: "email",
        },
        {
            control,
            defaultValue: profile?.phone,
            disabled: true,
            hasError: !!errors.phone?.message,
            label: "Phone Number",
            name: "phone",
            register,
            type: "text",
        },
        {
            control,
            defaultValue: profile?.address,
            hasError: !!errors.address?.message,
            inputType: "textarea",
            label: "Address",
            name: "address",
            register,
        },
    ];

    return {
        businessFields,
        contactFields,
        control,
        handleSubmit,
        personalFields,
    };
}
