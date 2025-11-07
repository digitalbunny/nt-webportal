import { FieldTypeEnum, FormFieldFactory } from "~/components/form-builder/types";
import type { TypeNumberFieldFormSchema } from "~/components/form-builder/fields/number-field/useNumberPropertiesForm"
import { z } from "zod";



class NumberFormField extends FormFieldFactory {
    public min?: number;
    public max?: number;
    public step?: number;
    public placeholder?: string;
    public value?: number
    static readonly baseSchema: z.ZodNumber = z.coerce.number();

    constructor(
        name: string,
        label: string,
    ) {
        super(name, FieldTypeEnum.NUMBER);
        this.label = label;
    }

    public toSchema(): z.ZodType {
        if (this.required == false) {
            return NumberFormField.baseSchema.optional();
        }

        let schema = NumberFormField.baseSchema;
        if (this.min) {
            schema = schema.min(this.min);
        }
        if(this.max) {
            schema = schema.max(this.max);
        }
        return schema;
    }

    public fromJson(json: TypeNumberFieldFormSchema) {
        this.name = json.name;
        this.label = json.label;
        this.helpText = json.helpText ?? undefined;
        this.min = json.min
        this.max = json.max;
        this.required = json.required
    }
}

export default NumberFormField