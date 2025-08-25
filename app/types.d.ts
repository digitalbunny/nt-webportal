// 💡 export globally reusable type definitions
import type { BadgeIntent } from "~/components/badge";
import { ParsedSearchParams } from "r3-utils/utils";

export interface IconProps {
    className?: string;
    strokeWidth?: string | number | undefined;
}

export type IconType = FC<IconProps>;

export type BadgeType =
    | "warning"
    | "danger"
    | "success"
    | "info"
    | "disabled"
    | "primary";

export interface QueryOptions extends ParsedSearchParams {
    /**
     * The search query string to filter results.
     */
    q?: string;

    /**
     * The page number for pagination.
     */
    page?: string;
    /**
     * The page size.
     */
    page_size?: string;
}

export interface FormErrorType<T = unknown> {
    status: number;
    data?: T;
    errorMessage?: string;
}

export interface Color {
    color: string;
    opacity?: number;
}

export type EnumLabelValueType = {
    label: string;
    badgeType: BadgeIntent;
    value: number;
};

export type EnumLabelValueMap = Record<number, EnumLabelValueType>;

export type ErrorType = {
    status: number;
    errors: object;
    message: string;
    success: boolean;
};

export type APIResponse<T> = {
    success: boolean;
    message: string;
    data: T;
};

export type MediaUploadResponse = {
    fileUrl: string;
    original_name: string;
    size: number;
    mime_type: string;
    folder: string;
    fileName: string;
};

/**
 * Union type of LabelWithNumberValue and LabelWithStringValue.
 */
export interface LabelWithValue {
    label: string;
    value: number | string | boolean;
}
