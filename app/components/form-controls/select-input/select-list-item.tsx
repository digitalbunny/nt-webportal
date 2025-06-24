import {
    type ComponentPropsWithoutRef,
    type ComponentRef,
    forwardRef,
} from "react";
import { ChevronUpIcon } from "@heroicons/react/24/outline";
import { cn } from "~/utils/cn";
import type { IconType } from "~/types";
import { Select as SelectPrimitive } from "radix-ui";

const SelectListItem = forwardRef<
    ComponentRef<typeof SelectPrimitive.Item>,
    ComponentPropsWithoutRef<typeof SelectPrimitive.Item> & {
        icon?: IconType;
    }
>(({ className, children, icon: Icon, ...props }, ref) => (
    <SelectPrimitive.Item
        ref={ref}
        className={cn(
            "relative flex w-full cursor-default items-center rounded-md py-1.5 pr-8 pl-2 text-sm outline-none select-none",
            "focus:text-primary focus:bg-gray-100 data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
            className
        )}
        {...props}
    >
        {Icon && (
            <span className="mr-2 h-4 w-4">
                <Icon className="h-4 w-4" />
            </span>
        )}
        <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
        <SelectPrimitive.ItemIndicator className="absolute right-2 flex items-center justify-center">
            <ChevronUpIcon className="h-4 w-4" />
        </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
));

SelectListItem.displayName = SelectPrimitive.Item.displayName;

export default SelectListItem;
