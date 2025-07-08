import BasicButton from "~/components/buttons/basic-button";
import { cn } from "~/utils";
import { RingSpinnerIcon } from "~/components/icons";
import { useBuyMessages } from "~/routes/dashboard/bulk-sms/home/buy-messages/use-buy-messages";

type InputWithOptionsProps = {
    isSubmitting: boolean;
};

const InputWithOptions = (props: InputWithOptionsProps) => {
    const { amount, defaultOptions, isAmountTab, setAmount } = useBuyMessages();

    return (
        <div className="space-y-8">
            <section className="relative space-y-2">
                <div className="absolute bottom-6 left-0 text-2xl">
                    {isAmountTab ? "TZS" : "SMS"}
                </div>

                <div className="absolute right-0 bottom-6 z-20 flex items-center gap-3">
                    <button
                        type="button"
                        className="text-sm text-gray-500"
                        onClick={() => setAmount(0)}
                    >
                        Clear
                    </button>
                    {props.isSubmitting && <RingSpinnerIcon />}
                </div>

                <input
                    type="text"
                    placeholder="0"
                    value={amount}
                    onChange={(event) => setAmount(Number(event.target.value))}
                    className={cn(
                        "relative w-full py-2 pl-14 text-2xl font-medium",
                        "border-0 border-b border-gray-200 bg-transparent",
                        "transition-colors focus:border-green-600 focus:ring-0 focus:outline-none"
                    )}
                />
                <p className="text-xs text-gray-500">
                    {isAmountTab
                        ? "*The minimum amount you can buy sms is TZS 30,000"
                        : "*The minimum quantity of sms allowed is 1500 SMS"}
                </p>
            </section>

            <section>
                <h5 className="mb-4 text-sm font-medium">Quick Select</h5>

                <div className="flex flex-wrap gap-2">
                    {defaultOptions.map((option) => (
                        <BasicButton
                            key={option}
                            type="button"
                            intent="ghost"
                            onClick={() => setAmount(option)}
                            className={cn(
                                "cursor-pointer rounded-full border border-gray-400 px-3 py-1.5 text-xs",
                                option == amount && "bg-gray-200"
                            )}
                        >
                            {isAmountTab ? "TZS" : "SMS"} &nbsp;{" "}
                            {option.toLocaleString()}
                        </BasicButton>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default InputWithOptions;
