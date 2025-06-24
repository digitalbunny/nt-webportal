import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

export const MenuVariants = cva(
    "flex w-full items-center gap-4 px-4 py-2 text-xs xl:text-sm rounded-l-3xl font-medium transition-colors",
    {
        compoundVariants: [
            // Primary intent variants
            {
                active: true,
                className: "bg-secondary-400 text-gray-800",
                intent: "primary",
            },
            {
                active: false,
                className: "text-white",
                intent: "primary",
            },
            // Secondary intent variants
            {
                active: true,
                className: "bg-secondary-400 text-gray-800",
                intent: "secondary",
            },
            {
                active: false,
                className: "text-gray-800",
                intent: "secondary",
            },
            // Ghost intent variants
            {
                active: true,
                className: "bg-gray-100 text-gray-900",
                intent: "ghost",
            },
            {
                active: false,
                className: "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                intent: "ghost",
            },
        ],
        defaultVariants: {
            active: false,
            intent: "secondary",
        },
        variants: {
            active: {
                false: "",
                true: "",
            },
            intent: {
                ghost: "",
                primary: "",
                secondary: "",
            },
        },
    }
);

export const ActiveMenuVariants = cva("w-1 h-full rounded", {
    defaultVariants: {
        intent: "primary",
    },
    variants: {
        intent: {
            ghost: "bg-gray-800",
            primary: "bg-primary-900",
            secondary: "bg-secondary-900",
        },
    },
});

export type MenuLink = {
    icon?: ReactNode;
    name: string;
    link: string;
    pattern: RegExp;
    intent?: VariantProps<typeof MenuVariants>["intent"];
};

export type Menu = MenuLink & {
    group?: MenuLink[];
};
