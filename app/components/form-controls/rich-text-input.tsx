import { type Control, Controller } from "react-hook-form";
import {
    EditorSmall,
    type EditorSmallProps,
} from "~/components/form-controls/tip-tap-editor/editor-small/editor-small";
import { cn } from "~/utils/cn";
import type { FC } from "react";
import { FieldContainer } from "~/components/form-controls/common";
import Label from "~/components/form-controls/label";

export interface Props extends Omit<EditorSmallProps, "className"> {
    control: Control;
    name: string;
    hasError?: boolean;
    label: string;
    labelClassName?: string;
    wrapperClassName?: string;
}

const RichTextInput: FC<Props> = ({
    control,
    label,
    name,
    hasError,
    wrapperClassName,
    labelClassName,
    ...rest
}) => {
    return (
        <Controller
            control={control}
            render={({ field: { onChange: handleChange } }) => (
                <FieldContainer>
                    <Label label={label} className={labelClassName} />
                    <EditorSmall
                        onChange={handleChange}
                        className={cn({
                            "border-red-500": hasError,
                            wrapperClassName,
                        })}
                        {...rest}
                    />
                </FieldContainer>
            )}
            name={name}
        />
    );
};
export default RichTextInput;
