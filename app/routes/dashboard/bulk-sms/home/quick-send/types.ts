import type { TypeSenderId } from "~/routes/dashboard/bulk-sms/sender-ids/resources";

export type TypeMessage = {
    sender_id: TypeSenderId;
    recipient: number;
    message: string;
    credits: number;
    created_by: number;
    updated_at: string;
    createdAt: string;
    id: number;
};

export type QuickSendActionResponse = {
    balance: number;
    smses: TypeMessage[];
    credits_spent: number;
    schedule: string;
};
