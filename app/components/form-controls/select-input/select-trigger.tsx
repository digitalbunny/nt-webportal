import {
    type ComponentPropsWithoutRef,
    type ComponentRef,
    forwardRef,
} from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { cn } from "~/utils/cn";
import { inputClassNames } from "~/components/form-controls/common";
import { RingSpinnerIcon } from "~/components/icons";
import { Select as SelectPrimitive } from "radix-ui";

const SelectTrigger = forwardRef<
    ComponentRef<typeof SelectPrimitive.Trigger>,
    ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
        hasError?: boolean;
        loading?: boolean;
        className?: string;
    }
>(({ className, hasError, loading, children, ...props }, ref) => (
    <SelectPrimitive.Trigger
        ref={ref}
        className={cn(
            inputClassNames,
            "flex w-full items-center justify-between py-2.5",
            "text-left focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            {
                "border-rose-500 focus:border-rose-500 focus:ring-rose-500/30":
                    hasError,
            },
            className
        )}
        {...props}
    >
        {children}
        <div className="flex items-center">
            {loading ? (
                <RingSpinnerIcon className="ml-2" />
            ) : (
                <SelectPrimitive.Icon asChild>
                    <ChevronDownIcon className="size-4 opacity-50" />
                </SelectPrimitive.Icon>
            )}
        </div>
    </SelectPrimitive.Trigger>
));

SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

export default SelectTrigger;
