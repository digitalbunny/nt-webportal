import type { BadgeIntent } from "~/components/badge";

// 💡 export globally reusable  constants eg. export const HTTP_OK= 200;
export const HTTP_NOT_FOUND = 404;
export const HTTP_BAD_REQUEST = 400;
export const HTTP_UNAUTHORIZED = 401;
export const HTTP_METHOD_NOT_ALLOWED = 405;
export const HTTP_FORBIDDEN = 403;
export const HTTP_INTERNAL_SERVER_ERROR = 500;
export const HTTP_SERVICE_NOT_AVAILABLE = 503;
export const HTTP_NOT_ACCEPTABLE = 406;
export const OFFLINE_ERROR_CODE = 600;
export const NETWORK_ERROR_CODE = [
    "ENOTFOUND",
    "ETIMEDOUT",
    "ECONNREFUSED",
    "ENETUNREACH",
];

export enum SEX_ENUM {
    MALE = 1,
    FEMALE,
}

export enum UserTypeEnum {
    ADMIN = 1,
    AGENT = 2,
    RESELLER = 3,
    CLIENT = 4,
    DEVELOPER = 5,
}

export const UserTypeMap: Record<UserTypeEnum, string> = {
    [UserTypeEnum.ADMIN]: "ADMIN",
    [UserTypeEnum.AGENT]: "AGENT",
    [UserTypeEnum.RESELLER]: "RESELLER",
    [UserTypeEnum.CLIENT]: "CLIENT",
    [UserTypeEnum.DEVELOPER]: "DEVELOPER",
};

export enum SystemStatusEnum {
    PENDING = 1,
    PROCESSING = 2,
    ACTIVE = 3,
    ALLOCATED = 4,
    NOT_AVAILABLE = 5,
    DENIED = 6,
    SUSPENDED = 7,
    SENT = 8,
    ACCEPTED = 9,
    DELIVERED = 10,
    REJECTED = 11,
    UNDELIVERED = 12,
    FAILED = 13,
    UNSUPPORTED = 14,
    ERROR = 15,
    REFUNDED = 16,
}

export type SystemMapValue = {
    intent: BadgeIntent;
    label: string;
    value: number;
};

export type PaymentMapValue = {
    intent: BadgeIntent;
    label: string;
    value: string;
};

export type AccessMapValue = {
    label: string;
    value: number;
};

export type TrainingMapValue = {
    intent: BadgeIntent;
    label: string;
    value: number;
};

export const SystemStatusMap: Record<SystemStatusEnum, SystemMapValue> = {
    [SystemStatusEnum.PENDING]: {
        intent: "warning",
        label: "Pending",
        value: 1,
    },
    [SystemStatusEnum.PROCESSING]: {
        intent: "warning",
        label: "Processing",
        value: 2,
    },
    [SystemStatusEnum.ACTIVE]: {
        intent: "success",
        label: "Active",
        value: 3,
    },
    [SystemStatusEnum.ALLOCATED]: {
        intent: "success",
        label: "Allocated",
        value: 4,
    },
    [SystemStatusEnum.NOT_AVAILABLE]: {
        intent: "danger",
        label: "Not Available",
        value: 5,
    },
    [SystemStatusEnum.DENIED]: {
        intent: "danger",
        label: "Denied",
        value: 6,
    },
    [SystemStatusEnum.SUSPENDED]: {
        intent: "primary",
        label: "Suspended",
        value: 7,
    },
    [SystemStatusEnum.SENT]: {
        intent: "success",
        label: "Sent",
        value: 8,
    },
    [SystemStatusEnum.ACCEPTED]: {
        intent: "success",
        label: "Accepted",
        value: 9,
    },
    [SystemStatusEnum.DELIVERED]: {
        intent: "success",
        label: "Delivered",
        value: 10,
    },
    [SystemStatusEnum.REJECTED]: {
        intent: "danger",
        label: "Rejected",
        value: 11,
    },
    [SystemStatusEnum.UNDELIVERED]: {
        intent: "warning",
        label: "Undelivered",
        value: 12,
    },
    [SystemStatusEnum.FAILED]: {
        intent: "danger",
        label: "Failed",
        value: 13,
    },
    [SystemStatusEnum.UNSUPPORTED]: {
        intent: "warning",
        label: "Unsupported",
        value: 14,
    },
    [SystemStatusEnum.ERROR]: {
        intent: "danger",
        label: "Error",
        value: 15,
    },
    [SystemStatusEnum.REFUNDED]: {
        intent: "success",
        label: "Refunded",
        value: 16,
    },
};

export enum PaymentStatusEnum {
    PENDING = 1,
    SUCCESS = 2,
    FAILED = 3,
    EXPIRED = 4,
    CANCELLED = 5,
    REFUNDED = 6,
}

export const PaymentStatusMap: Record<PaymentStatusEnum, PaymentMapValue> = {
    [PaymentStatusEnum.PENDING]: {
        intent: "warning",
        label: "Pending",
        value: "pending",
    },
    [PaymentStatusEnum.SUCCESS]: {
        intent: "success",
        label: "Success",
        value: "success",
    },
    [PaymentStatusEnum.FAILED]: {
        intent: "danger",
        label: "Failed",
        value: "failed",
    },
    [PaymentStatusEnum.EXPIRED]: {
        intent: "danger",
        label: "Expired",
        value: "expired",
    },
    [PaymentStatusEnum.CANCELLED]: {
        intent: "danger",
        label: "Cancelled",
        value: "cancelled",
    },
    [PaymentStatusEnum.REFUNDED]: {
        intent: "ghost",
        label: "Refunded",
        value: "refunded",
    },
};

export enum TrainingStatusEnum {
    PENDING = 1,
    FAILED = 2,
    SUCCESS = 3,
}

export const TrainingStatusMap: Record<TrainingStatusEnum, TrainingMapValue> = {
    [TrainingStatusEnum.PENDING]: {
        intent: "warning",
        label: "Pending",
        value: 1,
    },
    [TrainingStatusEnum.SUCCESS]: {
        intent: "success",
        label: "Success",
        value: 3,
    },
    [TrainingStatusEnum.FAILED]: {
        intent: "danger",
        label: "Failed",
        value: 2,
    },
};

export const globalColors = {
    danger: "#d51e1e",
    info: "#166ced",
    outline: "#e3e7e8",
    primary: "#1f272d",
    primaryDark: "#0c4f15",
    secondary: "#1ccb2a",
    success: "#009959",
    surfaceContainer: "#e1e9ec",
    warning: "#e5ba23",
};

export enum AccessTypeEnum {
    PUBLIC = 1,
    PRIVATE = 2,
}

export const AccessTypeMap: Record<AccessTypeEnum, AccessMapValue> = {
    [AccessTypeEnum.PUBLIC]: { label: "PUBLIC", value: 1 },
    [AccessTypeEnum.PRIVATE]: { label: "PRIVATE", value: 2 },
};

export enum ConversationStatus {
    INBOX = "INBOX",
    RESOLVED = "RESOLVED",
    HUMAN = "HUMAN",
}

export enum CHATBOT_STATUS {
    FAILED = 0,
    PENDING = 1,
    STARTED = 2,
    SUCCESS = 3,
}
