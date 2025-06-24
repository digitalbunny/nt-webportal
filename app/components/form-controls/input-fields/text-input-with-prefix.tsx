import {
    TextInputBasic,
    type TextInputBasicProps,
} from "~/components/form-controls/input-fields/text-input-basic";
import { cn } from "~/utils/cn";
import { forwardRef } from "react";
import type { IconType } from "~/types";

export interface TextInputWithPrefixProps
    extends Omit<TextInputBasicProps, "prefix"> {
    prefixcomponent?: IconType | string;
    hasError?: boolean;
    prefixClassName?: string;
    wrapperClassName?: string;
}

export const TextInputWithPrefix = forwardRef<
    HTMLInputElement,
    TextInputWithPrefixProps
>(
    (
        {
            wrapperClassName,
            prefixcomponent: Prefix,
            className,
            prefixClassName,
            ...rest
        },
        ref
    ) => {
        const isPrefixString = typeof Prefix === "string";

        return (
            <div className={cn("group relative", wrapperClassName)}>
                <TextInputBasic
                    ref={ref}
                    className={cn("pl-12", className, {
                        "pl-12": isPrefixString,
                    })}
                    {...rest}
                />

                {!isPrefixString
                    ? Prefix && (
                          <Prefix
                              className={cn(
                                  "absolute top-0 bottom-0 left-4 my-auto size-5 text-gray-400",
                                  prefixClassName
                              )}
                          />
                      )
                    : Prefix && (
                          <p
                              className={cn(
                                  "absolute inset-y-0 left-5 flex flex-col justify-center text-sm text-gray-400",
                                  prefixClassName
                              )}
                          >
                              {Prefix}
                          </p>
                      )}
            </div>
        );
    }
);

TextInputWithPrefix.displayName = "TextInputWithPrefix";
