import AvatarInput, {
    type AvatarInputProps,
} from "~/components/form-controls/avatar-input/avatar-input";
import { type Control, Controller } from "react-hook-form";
import type { FC } from "react";

export interface Props
    extends Omit<AvatarInputProps, "onChange" | "className"> {
    control: Control;
    name: string;
    label: string;
    wrapperClassName?: string;
}

export const AvatarFormInput: FC<Props> = (props) => {
    const { control, name, wrapperClassName, ...rest } = props;

    return (
        <Controller
            control={control}
            render={({ field: { onChange } }) => (
                <AvatarInput
                    {...rest}
                    className={wrapperClassName}
                    onChange={onChange}
                />
            )}
            name={name}
        />
    );
};
