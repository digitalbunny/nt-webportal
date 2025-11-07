import { type Choice, FieldTypeEnum, FormFieldFactory } from "~/components/form-builder/types";
import type { TypeSelectFieldFormSchema } from "~/components/form-builder/fields/select-field/useSelectPropertiesForm";
import { z } from "zod";



class SelectFormField extends FormFieldFactory {
    public options: Choice[];
    public value?: string
    static readonly baseSchema: z.ZodString = z.string();

    constructor(
        name: string,
        label: string,
        options: Choice[]
    ) {
        super(name, FieldTypeEnum.SELECT, );
        this.label = label;
        this.options = options;
    }

    public toSchema(): z.ZodType {
        if (this.required == false) {
            return SelectFormField.baseSchema.optional();
        }

        return SelectFormField.baseSchema;
    }

    public fromJson(json: TypeSelectFieldFormSchema) {
        this.name = json.name;
        this.label = json.label;
        this.helpText = json.helpText ?? undefined;
        this.options = json.options;
        this.required = json.required
    }
}

export default SelectFormField