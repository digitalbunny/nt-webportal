export const VAT_RATE = 0.18;

export const MessageOptions = [
    1500, 2000, 5_000, 10_000, 20_000, 30_000, 50_000, 100_000,
];
export const AmountOptions = [30_000, 35_000, 50_000, 60_000, 80_000, 100_000];

export enum TabEnum {
    AMOUNT = "amount",
    SMS = "sms",
}

export const TabOptions = [
    {
        id: TabEnum.AMOUNT,
        name: "Amount Based Recharge",
    },
    {
        id: TabEnum.SMS,
        name: "SMS Based Recharge",
    },
];

export enum PaymentOptionsEnum {
    MIXX = 1,
    AIRTEL = 2,
    MPESA = 3,
    BANK = 4,
}

export const PaymentOptions = [
    { label: "Airtel Money", value: PaymentOptionsEnum.AIRTEL },
    { label: "Mixx by Yas", value: PaymentOptionsEnum.MIXX },
    { label: "M-Pesa", value: PaymentOptionsEnum.MPESA },
    { label: "Bank", value: PaymentOptionsEnum.BANK },
];

export type PlanResponse = {
    data: {
        base_amount: number;
        vat_amount: number;
        vat_percentage: number;
        value: number;
        price_per_sms: number;
    };
};

export type PaymentPayload = {
    quantity: number;
    phone_number: number;
    provider: number;
};

// Calculate VAT amount from a subtotal
export const calculateVAT = (subtotal: number): number => {
    return subtotal * VAT_RATE;
};

// Calculate total amount including VAT
export const calculateTotal = (subtotal: number): number => {
    return subtotal + calculateVAT(subtotal);
};
