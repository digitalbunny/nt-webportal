import { FieldTypeEnum, FormFieldFactory } from "~/components/form-builder/types";
import type { TypeTimeFieldFormSchema } from "~/components/form-builder/fields/time-field/useTimePropertiesForm";
import { z } from "zod";



class TimeFormField extends FormFieldFactory {
    public min?: string;
    public max?: string;
    public value?: number
    static readonly baseSchema: z.ZodString = z.string();
    static readonly pattern: string = "^([01]\\d|2[0-3]):([0-5]\\d)$";

    constructor(
        name: string,
        label: string,
    ) {
        super(name, FieldTypeEnum.TIME);
        this.label = label;
    }

    public toSchema(): z.ZodType {
        if (this.required == false) {
            return TimeFormField.baseSchema.optional();
        }

        let schema: z.ZodType = TimeFormField.baseSchema;
        const regex = new RegExp(TimeFormField.pattern);

        schema = schema.refine(val => regex.test(val), {
            message: "time must be in HH:mm format (00:00 to 23:59)"
        })

        if (this.min) {
            schema = schema.refine(val => val >= this.min!, {
            message: "Time is earlier than the minimum allowed (08:00)",
        });
        }
        if(this.max) {
            schema = schema.refine(val => val <= this.max!, {
                message: "Time is later than the maximum allowed (18:00)",
            });
        }
        return schema;
    }

    public fromJson(json: TypeTimeFieldFormSchema) {
        this.name = json.name;
        this.label = json.label;
        this.helpText = json.helpText ?? undefined;
        this.min = json.min;
        this.max = json.max;
        this.required = json.required
    }
}

export default TimeFormField