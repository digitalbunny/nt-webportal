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
    company_address: z.string().optional().optional(),
    company_name: NoneEmptyStringSchema("company name"),
    email: NoneEmptyStringSchema("email").email(),
    firstName: NoneEmptyStringSchema("first name").max(15),
    lastName: NoneEmptyStringSchema("last name").max(15),
    phone: NoneEmptyStringSchema("phone name"),
    profileImage: z.string().optional(),
    tin: NoneEmptyStringSchema("tin").min(9),
    vrn: z.string().optional(),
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

    useEffect(() => {
        if (profile) {
            setValue("address", profile?.address ?? "");
            setValue("profileImage", profile?.profileImage);
            setValue("company_address", profile?.user_detail?.company_address);
            setValue("company_name", profile?.user_detail?.company_name ?? "");
            setValue("email", profile?.email);
            setValue("firstName", profile?.firstName);
            setValue("lastName", profile?.lastName);
            setValue("phone", profile?.phone);
            setValue("tin", profile?.user_detail?.tin ?? "");
            setValue("vrn", profile?.user_detail?.vrn);
        }
    }, [profile]);

    const businessFields: FormField<TypeProfileForm>[] = [
        {
            defaultValue: profile?.user_detail?.company_name,
            hasError: !!errors.company_name?.message,
            label: "Company Name",
            name: "company_name",
            placeholder: "e.g. Spark Micro-Finance",
            register,
            type: "text",
        },
        {
            defaultValue: profile?.user_detail?.vrn,
            hasError: !!errors.vrn?.message,
            label: "VRN (Value Added Tax Registration Number)",
            name: "vrn",
            placeholder: "e.g.230115100",
            register,
        },
        {
            defaultValue: profile?.user_detail?.tin,
            hasError: !!errors.tin?.message,
            label: "TIN (Tax Identification Number)",
            name: "tin",
            placeholder: "e.g. 100200100",
            register,
        },
        {
            defaultValue: profile?.user_detail?.company_address,
            hasError: !!errors.company_address?.message,
            label: "Company Address",
            name: "company_address",
            register,
            type: "text",
        },
    ];

    const personalFields: FormField<TypeProfileForm>[] = [
        {
            defaultValue: profile?.firstName,
            hasError: !!errors.firstName?.message,
            label: "First Name",
            name: "firstName",
            placeholder: "e.g. Janeth",
            register,
            type: "text",
        },
        {
            defaultValue: profile?.lastName,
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
