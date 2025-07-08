import {
    calculateTotal,
    calculateVAT,
    VAT_RATE,
} from "~/routes/dashboard/bulk-sms/home/buy-messages/common";
import { PaymentPlanLoader } from "~/routes/dashboard/bulk-sms/home/buy-messages/index/loading-elements";

type PaymentPlanProps = {
    amount: number;
    messages: number;
    rate: number;
    isPrice?: boolean;
    isLoading?: boolean;
};

const PaymentPlan = (props: PaymentPlanProps) => {
    const formattedAmount = props.amount.toLocaleString();
    const messageCount = props.messages.toLocaleString();
    const hasData = props.amount > 0 && props.rate > 0;

    // Calculate VAT and total
    const subtotal = props.amount;
    const vatAmount = calculateVAT(subtotal);
    const totalAmount = calculateTotal(subtotal);

    if (props.isLoading) {
        return <PaymentPlanLoader />;
    }

    return (
        <div className="bg-secondary-900/5 border-secondary-900/10 space-y-6 rounded-xl border p-6">
            <h3 className="text-lg font-semibold">Your Plan</h3>
            {!hasData ? (
                <div className="text-sm text-gray-500">
                    Enter an amount to see your plan details
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="text-xl font-semibold">
                        {props.isPrice ? (
                            <div className="flex gap-2">
                                {messageCount} Messages
                            </div>
                        ) : (
                            <div>TZS {formattedAmount}</div>
                        )}
                    </div>

                    <div className="space-y-1 text-sm font-normal">
                        <p className="">@ TZS {props.rate}/sms</p>
                    </div>

                    {/* Price breakdown with VAT */}
                    <div className="border-secondary-900/20 space-y-4 border-t py-3">
                        <div className="flex justify-between text-sm">
                            <span>Subtotal:</span>
                            <span>TZS {formattedAmount}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span>VAT ({(VAT_RATE * 100).toFixed(0)}%):</span>
                            <span>TZS {vatAmount.toLocaleString()}</span>
                        </div>

                        <div className="border-secondary-900/20 flex justify-between border-t py-3 font-semibold">
                            <span>Total:</span>
                            <span>TZS {totalAmount.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PaymentPlan;
