import { FieldTypeEnum, FormFieldFactory } from "~/components/form-builder/types";
import type { TypeTextAreaFieldFormSchema } from "~/components/form-builder/fields/text-area-field/useTextAreaProperiesForm";
import { z } from "zod";



class TextAreaFormField extends FormFieldFactory {
    public maxlength?: number;
    public minlength?: number;
    public placeholder?: string;
    public value?: string
    static readonly baseSchema: z.ZodString = z.string();

    constructor(
        name: string,
        label: string,
    ) {
        super(name, FieldTypeEnum.TEXT);
        this.label = label;
    }

    public toSchema(): z.ZodType {
        if (this.required == false) {
            return TextAreaFormField.baseSchema.optional();
        }

        let schema = TextAreaFormField.baseSchema;
        if (this.minlength) {
            schema = schema.min(this.minlength);
        }
        if(this.maxlength) {
            schema = schema.max(this.maxlength);
        }
        return schema;
    }

    public fromJson(json: TypeTextAreaFieldFormSchema) {
        this.name = json.name;
        this.label = json.label;
        this.helpText = json.helpText ?? undefined;
        this.placeholder = json.placeholder;
        this.minlength = json.minlength;
        this.maxlength = json.maxlength;
        this.required = json.required
    }
}

export default TextAreaFormField