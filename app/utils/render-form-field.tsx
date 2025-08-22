import {
    ComboboxInput,
    type ComboBoxOptionProp,
} from "~/components/form-controls/combobox-input";
import type {
    Control,
    FieldValues,
    Path,
    UseFormRegister,
} from "react-hook-form";
import TextInputField, {
    type InputType,
} from "~/components/form-controls/input-fields/text-input-field";
import { AvatarFormInput } from "~/components/form-controls/avatar-input";
import Checkbox from "~/components/form-controls/checkbox";
import { cn } from "~/utils/cn";
import DragAndDropFileInputField from "~/components/form-controls/file-input/drag-and-drop-input";
// import FileInputField from "~/components/forms/form-controls/input-fields/upload-file-input";
import type { IconType } from "~/types";
import type { ReactNode } from "react";
import type { ResetOn } from "~/components/form-controls/combobox/combobox";
import RichTextInput from "~/components/form-controls/rich-text-input";
import { SelectInput } from "~/components/form-controls/select-input/select-input";
import type { SelectInputOptionType } from "r3-utils/zod-common";
import type { SelectInputProps } from "~/components/form-controls/select-input/types";
import Textarea from "~/components/form-controls/textarea-input";
import type { TextInputProps } from "~/components/form-controls/text-input";

type TFormFieldTypes =
    | "select"
    | "textInput"
    | "textarea"
    | "checkbox"
    | "file-draggable"
    // | "file"
    | "avatar-input"
    | "textarea-rich"
    | "combobox";

type DefaultValue =
    | string
    | number
    | string[]
    | number[]
    | undefined
    | SelectInputOptionType[];

export interface FormField<TFieldValues extends FieldValues = FieldValues>
    extends Omit<TextInputProps, "defaultValue">,
        Partial<Pick<SelectInputProps, "options" | "containerClassName">> {
    defaultChecked?: boolean;
    onSearch?: (value: string) => void;
    isPassword?: boolean;
    multiselect?: boolean;
    minValue?: number;
    rangeUnit?: string;
    prefixcomponent?: IconType | string;
    currency?: "Tsh" | "$";
    innerWrapperClassName?: string;
    step?: number;
    rows?: number;
    type?: InputType;
    maxValue?: number;
    defaultValue?: DefaultValue;
    emptyDataMessage?: string;
    inputType?: TFormFieldTypes;
    loading?: boolean;
    control?: Control<TFieldValues>;
    register?: UseFormRegister<TFieldValues>;
    name: Path<TFieldValues>;
    resetOn?: ResetOn;
    wrapperClassName?: string;
    onInputChange?: (value: string) => void;
    triggerComponent?: ReactNode;
    loadingComponent?: ReactNode;
    renderOption?: <TOption extends SelectInputOptionType>(
        props: ComboBoxOptionProp<TOption>
    ) => ReactNode;
}

const formFields = {
    "avatar-input": AvatarFormInput,
    checkbox: Checkbox,
    combobox: ComboboxInput,
    // file: FileInputField,
    "file-draggable": DragAndDropFileInputField,
    select: SelectInput,
    textInput: TextInputField,
    textarea: Textarea,
    "textarea-rich": RichTextInput,
};

/**
 * Renders a form field based on the given FormField object.
 *
 * @param {FormField} field - The FormField object to render.
 * @returns {ReactNode} - The rendered form field component.
 */
function renderFormField<TFieldValues extends FieldValues = FieldValues>(
    field: FormField<TFieldValues>
): ReactNode {
    const defaultLabelClassName = "text-gray-700 font-normal text-[13.5px]";
    const defaultClassName =
        "lg:py-2.5 border-[1px] shadow-none bg-white text-gray-700 xl:text-[14.5px]";

    const {
        register,
        className,
        labelClassName,
        name,
        control,
        inputType = "textInput",
        ...otherProps
    } = field;

    const fieldClassName = {
        className: cn(defaultClassName, className, {
            "lg:py-0 text-primary": inputType === "checkbox",
        }),
        labelClassName: cn(defaultLabelClassName, labelClassName),
    };

    const FormField = formFields[inputType];

    return (
        // @ts-expect-error blah
        <FormField
            {...(!control && register ? register(name) : {})}
            {...(control && { control, name })}
            {...otherProps}
            {...fieldClassName}
        />
    );
}

export default renderFormField;
