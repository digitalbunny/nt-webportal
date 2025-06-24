import * as PopoverPrimitive from "@radix-ui/react-popover";
import { type ComponentRef, type FC, forwardRef } from "react";
import {
    type PopoverContentProps,
    type PopoverProps,
} from "@radix-ui/react-popover";
import { cn } from "~/utils/cn";
import SearchBox from "~/components/search-box";

// Define the extended interface
interface ExtendedPopoverContentProps extends PopoverContentProps {
    responsive?: boolean;
}

const Popover = (props: PopoverProps) => {
    return <PopoverPrimitive.Root {...props} />;
};

const PopoverTrigger = PopoverPrimitive.Trigger;
const PopoverClose = PopoverPrimitive.Close;

const PopoverContent = forwardRef<
    ComponentRef<typeof PopoverPrimitive.Content>,
    ExtendedPopoverContentProps
>(
    (
        {
            className,
            align = "center",
            sideOffset = 4,
            responsive = true,
            ...props
        },
        ref
    ) => (
        <PopoverPrimitive.Portal>
            <PopoverPrimitive.Content
                ref={ref}
                align={align}
                sideOffset={sideOffset}
                className={cn(
                    "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-[var(--radix-popover-trigger-width)] rounded-lg border border-gray-200 bg-white p-2 shadow-lg",
                    { "popover-content": responsive },
                    className
                )}
                {...props}
            />
        </PopoverPrimitive.Portal>
    )
);

PopoverContent.displayName = PopoverPrimitive.Content.displayName;

const PopoverSearch: FC<{ onChange: (value: string) => void }> = () => {
    return (
        <div className={"border-b border-gray-200 px-2 py-1.5"}>
            <SearchBox
                className={
                    "border-none pl-10 placeholder:text-gray-600 focus:ring-0"
                }
            />
        </div>
    );
};

Popover.Trigger = PopoverTrigger;
Popover.Content = PopoverContent;
Popover.Search = PopoverSearch;
Popover.Close = PopoverClose;
Popover.Arrow = PopoverPrimitive.Arrow;

export default Popover;
