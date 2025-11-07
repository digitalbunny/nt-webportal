import { FieldTypeEnum, FormFieldFactory } from "~/components/form-builder/types";
import type { TypeDateFieldFormSchema } from "~/components/form-builder/fields/date-field/useDatePropertiesForm";
import { z } from "zod";



class DateFormField extends FormFieldFactory {
    public min?: string;
    public max?: string;
    public value?: string
    static readonly baseSchema: z.ZodDate = z.coerce.date();

    constructor(
        name: string,
        label: string,
    ) {
        super(name, FieldTypeEnum.DATE);
        this.label = label;
    }

    public toSchema(): z.ZodType {
        if (this.required == false) {
            return DateFormField.baseSchema.optional();
        }

        let schema = DateFormField.baseSchema;
        if (this.min) {
            schema = schema.min(new Date(this.min), "date lower than the minimum allowed date");
        }
        if(this.max) {
            schema = schema.max(new Date(this.max), "date higher than the maximum allowed date");
        }
        return schema;
    }

    public fromJson(json: TypeDateFieldFormSchema) {
        this.name = json.name;
        this.label = json.label;
        this.helpText = json.helpText ?? undefined;
        this.min = json.min
        this.max = json.max;
        this.required = json.required
    }
}

export default DateFormField