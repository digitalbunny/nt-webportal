import { type Control, useController } from "react-hook-form";
import { forwardRef, lazy, Suspense, useRef } from "react";
import {
    TextInputBasic,
    type TextInputBasicProps,
} from "~/components/form-controls/input-fields/text-input-basic";
import { cn } from "~/utils";
import { inputClassNames } from "~/components/form-controls/common";
import type { PhoneInputProps } from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export interface CustomPhoneInputProps
    extends PhoneInputProps,
        Omit<
            TextInputBasicProps,
            "onBlur" | "onChange" | "onClick" | "onFocus" | "value"
        > {
    defaultCountry?: string;
    control: Control;
    hasError?: boolean;
    wrapperClassName?: string;
    className?: string;
    name: string;
}

const PhoneInput = lazy(() => import("react-phone-input-2"));

export const CustomPhoneInput = forwardRef<
    HTMLInputElement,
    CustomPhoneInputProps
>(
    (
        {
            //defaultCountry,
            hasError,
            className,
            name,
            control,
            wrapperClassName,
            ...rest
        },
        ref
    ) => {
        const localRef = useRef<HTMLInputElement>(null);
        const combinedRef = ref || localRef;

        const {
            field: { value, onChange, onBlur },
        } = useController({
            control,
            name,
        });

        return (
            <Suspense fallback={<TextInputBasic placeholder={"+255"} />}>
                <div
                    className={cn("group relative outline-0", wrapperClassName)}
                >
                    <PhoneInput
                        {...rest}
                        value={value}
                        inputProps={{
                            autoFocus: false,
                            ref: combinedRef,
                            required: true,
                        }}
                        inputClass={cn(
                            className,
                            "on-focus-phone-input",
                            inputClassNames
                        )}
                        onlyCountries={["tz"]}
                        countryCodeEditable={false}
                        buttonClass={"on-focus-phone-input"}
                        placeholder="Enter your phone number"
                        country={"tz"}
                        onChange={(value) => onChange(value)}
                        onBlur={onBlur}
                        buttonStyle={{
                            backgroundColor: "#FFFFFF",
                            border: hasError
                                ? "1px solid #f43f5e"
                                : "1px solid #d1d5db",
                            borderRadius: "1.5rem 0rem 0 1.5rem",
                            borderRight: "0",
                        }}
                        inputStyle={{
                            backgroundColor: "#FFFFFF",
                            border: hasError
                                ? "1px solid #f43f5e"
                                : "1px solid #d1d5db",
                            borderRadius: "1.5rem",
                            color: "#1f2937",
                            fontWeight: "lighter",
                            letterSpacing: "wider",
                            outline: "none",
                            overflow: "hidden",
                            padding: "1.3rem 3rem",
                            width: "100%",
                        }}
                    />
                </div>
            </Suspense>
        );
    }
);

CustomPhoneInput.displayName = "CustomPhoneInput";
