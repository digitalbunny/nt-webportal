import { FieldTypeEnum, FormFieldFactory, TextTypeEnum } from "~/components/form-builder/types";
import type { TypeTextFieldFormSchema } from "~/components/form-builder/fields/text-field/useTextPropertiesForm";
import { z } from "zod";



class TextFormField extends FormFieldFactory {
    public textType: TextTypeEnum;
    public maxlength?: number;
    public minlength?: number;
    public placeholder?: string;
    public value?: string
    static readonly baseSchema: z.ZodString = z.string();

    constructor(
        name: string,
        label: string,
    ) {
        super(name, FieldTypeEnum.VARCHAR);
        this.label = label;
        this.textType = TextTypeEnum.TEXT;
    }

    public toSchema(): z.ZodType {
        if (this.required == false) {
            return TextFormField.baseSchema.optional();
        }

        let schema = TextFormField.baseSchema;
        if(this.textType == TextTypeEnum.EMAIL) {
            schema = schema.url();
        }

        if (this.minlength) {
            schema = schema.min(this.minlength);
        }
        if(this.maxlength) {
            schema = schema.max(this.maxlength);
        }
        return schema;
    }

    public fromJson(json: TypeTextFieldFormSchema) {
        this.name = json.name;
        this.label = json.label;
        this.helpText = json.helpText ?? undefined;
        this.minlength = json.minlength
        this.maxlength = json.maxlength;
        this.placeholder = json.placeholder;
        this.required = json.required
    }
}

export default TextFormField