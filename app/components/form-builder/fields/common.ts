import * as z from "zod";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";

export const CommonFieldFormSchema = z.object({
    helpText: z.string().nullish(),
    label: NoneEmptyStringSchema("label"),
    name: NoneEmptyStringSchema("name"),
    required: z.boolean().default(false),
});

export type TypeCommonFieldFormSchema = z.infer<typeof CommonFieldFormSchema>;