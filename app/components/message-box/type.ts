export type MessageBoxIntent =
    | "primary"
    | "secondary"
    | "info"
    | "danger"
    | "default";

export const MessageBoxVariants = {
    variants: {
        intent: {
            danger: "bg-red-50 border-red-300",
            default: "bg-gray-50 border-gray-300",
            info: "bg-blue-50 border-blue-300",
            primary: "bg-primary-50 border-primary-100",
            secondary: "bg-secondary-50 border-secondary-600",
        },
    },
};
