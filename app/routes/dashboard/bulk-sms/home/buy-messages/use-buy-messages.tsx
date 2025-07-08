import {
    AmountOptions,
    MessageOptions,
    PaymentOptionsEnum,
    TabEnum,
} from "~/routes/dashboard/bulk-sms/home/buy-messages/common";
import {
    createContext,
    type Dispatch,
    type ReactNode,
    type SetStateAction,
    useContext,
    useState,
} from "react";
import { useSearchParamsState } from "r3-utils/hooks";

type TypeBuyMessageContext = {
    amount: number;
    paymentOption: number;
    phone?: string;
    setAmount: Dispatch<SetStateAction<number>>;
    setPaymentOption: Dispatch<SetStateAction<number>>;
    setPhone: Dispatch<SetStateAction<string | undefined>>;
    isAmountTab: boolean;
    isBankPayment: boolean;
    defaultOptions: number[];
};

const BuyMessageContext = createContext<TypeBuyMessageContext | null>(null);

export const useBuyMessages = () => {
    const context = useContext(BuyMessageContext);
    if (!context)
        throw new Error(
            "buy message provider should be used parent to this component"
        );
    return context;
};

export const BuyMessagesProvider = ({ children }: { children: ReactNode }) => {
    const [searchParam] = useSearchParamsState<{ tab: string }>();
    const [amount, setAmount] = useState<number>(0);
    const [paymentOption, setPaymentOption] = useState<number>(
        PaymentOptionsEnum.AIRTEL
    );
    const [phone, setPhone] = useState<string | undefined>();

    const isAmountTab = searchParam.tab == TabEnum.AMOUNT;
    const isBankPayment = paymentOption == PaymentOptionsEnum.BANK;
    const defaultOptions = isAmountTab ? AmountOptions : MessageOptions;

    return (
        <BuyMessageContext.Provider
            value={{
                amount,
                defaultOptions,
                isAmountTab,
                isBankPayment,
                paymentOption,
                phone,
                setAmount,
                setPaymentOption,
                setPhone,
            }}
        >
            <div>{children}</div>
        </BuyMessageContext.Provider>
    );
};
