import { FieldTypeEnum, FormFieldFactory } from "~/components/form-builder/types";
import { z } from "zod";



class HiddenFormField extends FormFieldFactory {
    public value?: string
    static readonly baseSchema: z.ZodString = z.string();

    constructor(
        name: string,
    ) {
        super(name, FieldTypeEnum.VARCHAR);
        this.required = true;
    }

    public toSchema(): z.ZodType {
        if (this.required == false) {
            return HiddenFormField.baseSchema.optional();
        }
        return HiddenFormField.baseSchema;
    }
}

export default HiddenFormField