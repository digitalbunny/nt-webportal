import { useEffect, useState } from "react";
import { useLocationState, useSearchParamsState } from "r3-utils/hooks";
import dayjs from "dayjs";
import { type FormField } from "~/utils/render-form-field";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { QueryTabOption } from "~/components/tabs/query-tabs";
import type { TypeContactGroup } from "~/routes/dashboard/contacts/groups/resources";
import type { TypeSenderId } from "~/routes/dashboard/sender-ids/resources";
import type { TypeTemplate } from "~/routes/dashboard/templates/resources";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export enum CampaignScheduleEnum {
    "none" = "none",
    "daily" = "daily",
    "weekly" = "weekly",
    "monthly" = "monthly",
}

// --------------  validation schema --------------

export const CompaignFormSchema = z.object({
    end_date: z.string().optional(),
    group_ids: z.array(
        z.object({
            label: z.string(),
            value: z.coerce.number(),
        })
    ),
    name: NoneEmptyStringSchema("campaign name"),
    schedule: NoneEmptyStringSchema("schedule"),
    sender_id: z.coerce.number({ message: "sender id must be a number" }),
    start_date: z.union([
        z.string().refine(
            (startDate) => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);

                const inputDate = new Date(startDate);
                inputDate.setHours(0, 0, 0, 0);
                return inputDate >= today;
            },
            {
                message: "Start date must be greater than today",
                path: ["start_date"],
            }
        ),
        z.undefined(),
    ]),
    template: NoneEmptyStringSchema("message"),
    time: z.string().optional(),
});

export type TypeCompaignFormForm = z.infer<typeof CompaignFormSchema>;

// ------------ end validation schema -------------

type Props = {
    senderIds: TypeSenderId[];
    groups: TypeContactGroup[];
};

export default function useManageCampaignForm({ senderIds, groups }: Props) {
    const template = useLocationState<TypeTemplate>();

    const [searchParams] = useSearchParamsState<QueryTabOption>();

    const {
        handleSubmit,
        register,
        control,
        getValues,
        setValue,
        watch,
        formState: { errors },
    } = useForm<TypeCompaignFormForm>({
        defaultValues: {
            schedule: CampaignScheduleEnum.none,
        },
        resolver: zodResolver(CompaignFormSchema),
    });

    const compaignName = watch("name", undefined);
    const message = watch("template", undefined);
    const startDate = watch("start_date", undefined);
    const frequency = watch("schedule", undefined);
    const group_ids = watch("group_ids", undefined);
    const sms = watch("template", "");
    const senderId = watch("sender_id");

    const getContactCount = () => {
        const ids = group_ids?.map((option) => option.value) ?? [];
        const selectedGroups = groups?.filter((group) =>
            ids.includes(group.id)
        );
        return selectedGroups.reduce(
            (sum, value) => sum + value.contacts_count,
            0
        );
    };

    const [isTemplateReadOnly, setIsTemplateReadOnly] = useState(false);

    const inputMessageCount = Math.ceil(sms.length / 160);
    const totalMessages = getContactCount() * inputMessageCount;

    const TAARIFA_MESSAGE = `Habari,

This is a test message from Notify Africa, bulk SMS solution.

To learn more contact us through +255759818157 or visit https://notify.africa`;

    useEffect(() => {
        const numericSenderId = Number(senderId);
        const selectedSenderId = senderIds.find(
            (s) => s.id === numericSenderId
        );

        if (selectedSenderId && selectedSenderId.name === "PUNGUZO") {
            setValue("template", TAARIFA_MESSAGE);
            setIsTemplateReadOnly(true);
        } else {
            setIsTemplateReadOnly(false);
            if (getValues("template") === TAARIFA_MESSAGE) {
                setValue("template", "");
            }
        }
    }, [senderId, senderIds, setValue, getValues]);

    const senderIdOptions = senderIds.map((el) => ({
        label: el.name,
        selected: false,
        value: el.id,
    }));

    const groupsOptions = groups.map((el) => ({
        label: `${el.name} (${el.contacts_count} contacts)`,
        selected: false,
        value: el.id,
    }));

    const campaignOptions = [
        CampaignScheduleEnum.daily,
        CampaignScheduleEnum.weekly,
        CampaignScheduleEnum.monthly,
    ].map((el) => ({
        label: el,
        value: el,
    }));

    const fields: FormField<TypeCompaignFormForm>[] = [
        {
            errorMessage: errors.name?.message,
            hasError: !!errors.name?.message,
            label: "Campaign Name",
            name: "name",
            placeholder: "e.g. Black Frday",
            register,
            type: "text",
        },
        {
            control,
            hasError: !!errors.group_ids?.message,
            inputType: "combobox",
            label: "Send To",
            multiselect: true,
            name: "group_ids",
            options: groupsOptions,
            placeholder: "Send To",
            register,
        },
        {
            control,
            hasError: !!errors.sender_id?.message,
            inputType: "select",
            label: "Sender ID",
            name: "sender_id",
            options: senderIdOptions,
            register,
        },
        {
            errorMessage: errors.template?.message,
            hasError: !!errors.template?.message,
            inputType: "textarea",
            label: "Message",
            name: "template",
            placeholder:
                "Type your message here, to insert tag use {name-of-tag}",
            readOnly: isTemplateReadOnly,
            register,
            rows: 6,
        },
    ];

    const laterFields: FormField<TypeCompaignFormForm>[] = [
        {
            errorMessage: errors.start_date?.message,
            hasError: !!errors.start_date?.message,
            label: "Pick Date",
            name: "start_date",
            register,
            required: frequency !== CampaignScheduleEnum.none,
            type: "date",
        },
        {
            errorMessage: errors.time?.message,
            hasError: !!errors.time?.message,
            label: "Pick Time",
            name: "time",
            register,
            required: frequency !== CampaignScheduleEnum.none,
            type: "time",
        },
    ];

    const recurringFields: FormField<TypeCompaignFormForm>[] = [
        {
            errorMessage: errors.start_date?.message,
            hasError: !!errors.start_date?.message,
            label: "Start Date",
            name: "start_date",
            register,
            required: frequency !== CampaignScheduleEnum.none,
            type: "date",
        },
        {
            errorMessage: errors.end_date?.message,
            hasError: !!errors.end_date?.message,
            label: "End Date",
            name: "end_date",
            register,
            type: "date",
        },
        {
            errorMessage: errors.time?.message,
            hasError: !!errors.time?.message,
            label: "Time",
            name: "time",
            register,
            required: frequency !== CampaignScheduleEnum.none,
            type: "time",
        },
        {
            control,
            errorMessage: errors.schedule?.message,
            hasError: !!errors.schedule?.message,
            inputType: "select",
            label: "Frequency",
            name: "schedule",
            options: campaignOptions,
            register,
        },
    ];

    useEffect(() => {
        if (frequency == CampaignScheduleEnum.none) {
            setValue("start_date", undefined);
            setValue("end_date", undefined);
            setValue("time", undefined);
            setValue("schedule", CampaignScheduleEnum.none);
        }
    }, [frequency]);

    useEffect(() => {
        if (template) {
            setValue("template", template.message);
        }
    }, [template]);

    useEffect(() => {
        switch (searchParams.tab) {
            case CampaignScheduleEnum.none:
                setValue("start_date", undefined);
                setValue("end_date", undefined);
                setValue("time", undefined);
                setValue("schedule", CampaignScheduleEnum.none);
                break;
            case CampaignScheduleEnum.daily:
                setValue(
                    "end_date",
                    dayjs(startDate).add(1, "day").format("YYYY-MM-DD")
                );
                setValue("time", undefined);
                setValue("schedule", CampaignScheduleEnum.daily);
                break;
            default:
                break;
        }
    }, [searchParams.tab, startDate]);

    return {
        compaignName,
        fields,
        frequency,
        handleSubmit,
        inputMessageCount,
        laterFields,
        message,
        recurringFields,
        setValue,
        sms,
        startDate,
        totalMessages,
        watch,
    };
}
