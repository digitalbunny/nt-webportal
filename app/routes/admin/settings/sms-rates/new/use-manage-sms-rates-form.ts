import { type FormField } from "~/utils/render-form-field";
import { type TypePricingScheme } from "~/routes/admin/settings/schemes/resources";
import type { TypeSmsRate } from "~/routes/admin/settings/sms-rates/resources";
import { useForm } from "react-hook-form";
import { useLocationState } from "r3-utils/hooks";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// --------------  validation schema --------------

export const SmsRateFormSchema = z.object({
    max_sms: z.coerce.number({ message: "max sms is required" }),
    min_sms: z.coerce.number({ message: "min sms is required" }),
    price: z.coerce.number({ message: "price is required" }),
    scheme_id: z.coerce.number({ message: "scheme_id is required" }),
});

export type TypeSmsRateForm = z.infer<typeof SmsRateFormSchema>;

// ------------ end validation schema -------------

type UseManageSmsRatesFormProps = {
    schemes: TypePricingScheme[];
};

const useManageSmsRatesForm = ({ schemes }: UseManageSmsRatesFormProps) => {
    const activeSmsRate = useLocationState<TypeSmsRate>();

    const {
        handleSubmit,
        register,
        control,
        formState: { errors },
    } = useForm<TypeSmsRateForm>({
        defaultValues: {
            ...activeSmsRate,
        },
        resolver: zodResolver(SmsRateFormSchema),
    });

    const schemesOptions = schemes.map((el) => ({
        label: el.name,
        selected: false,
        value: el.id,
    }));

    const fields: FormField<TypeSmsRateForm>[] = [
        {
            hasError: !!errors.min_sms?.message,
            label: "Min SMS",
            name: "min_sms",
            placeholder: "e.g. 10",
            register,
            type: "number",
        },
        {
            hasError: !!errors.max_sms?.message,
            label: "Max SMS",
            name: "max_sms",
            placeholder: "e.g. 20",
            register,
            type: "number",
        },
        {
            hasError: !!errors.price?.message,
            label: "Price Per SMS",
            name: "price",
            placeholder: "e.g. 25",
            register,
        },
        {
            control,
            errorMessage: errors.scheme_id?.message,
            hasError: !!errors.scheme_id?.message,
            inputType: "select",
            label: "Select Scheme",
            name: "scheme_id",
            options: schemesOptions,
            register,
        },
    ];

    return { fields, handleSubmit, isEditing: !!activeSmsRate };
};

export default useManageSmsRatesForm;
