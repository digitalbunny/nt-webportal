import Card from "~/components/card";
import { CustomPhoneInput } from "~/components/form-controls/input-fields/phone-input";
import DataList from "~/components/data-list";
import type { DataListItemProps } from "~/components/data-list";
import Disclaimer from "~/routes/dashboard/bulk-sms/buy-messages/index/disclaimer";
import { PaymentOptions } from "~/routes/dashboard/bulk-sms/buy-messages/common";
import { useBuyMessages } from "~/routes/dashboard/bulk-sms/buy-messages/use-buy-messages";
import { useForm } from "react-hook-form";

const PaymentMethod = () => {
    const { isBankPayment, paymentOption, setPaymentOption, setPhone } =
        useBuyMessages();

    const { control, watch } = useForm();

    watch((data, { name, type }) => {
        if (name == "phone" && type == "change") {
            setPhone(data.phone);
        }
    });

    const bankDetails: DataListItemProps[] = [
        {
            label: "Beneficiary",
            value: "ICT PFIXERS CO.LTD",
        },
        {
            label: "Beneficiary Address",
            value: "Kimara Temboni, Dar es Salaam TZ",
        },
        {
            label: "Bank",
            value: "CRDB",
        },
        {
            label: "Bank Address",
            value: "Azikiwe Dar es salaam",
        },
        {
            label: "Account Number",
            value: "0150220630101",
        },
        {
            label: "Swift Code",
            value: "CORUTZTZ",
        },
    ];

    return (
        <div className="space-y-4">
            <section className="space-y-1">
                <h5 className="font-semibold">Payment</h5>
                <p className="text-sm text-gray-500">
                    Choose a means you want to pay with from our available
                    payment method
                </p>
            </section>

            <section className="space-y-5">
                <div className="flex gap-4 text-sm">
                    {PaymentOptions.map((option) => (
                        <label
                            htmlFor={String(option.value)}
                            className="flex items-center gap-2"
                            key={option.value}
                        >
                            <input
                                type="radio"
                                name="payment-option"
                                id={String(option.value)}
                                value={option.value}
                                key={option.value}
                                onChange={() => setPaymentOption(option.value)}
                                checked={option.value == paymentOption}
                            />
                            <span>{option.label}</span>
                        </label>
                    ))}
                </div>

                <div>
                    {isBankPayment ? (
                        <div>
                            <h5 className="mb-1.5 font-medium">
                                Bank Transfer Information
                            </h5>
                            <p className="mb-4 text-sm text-gray-500">
                                Please use the provided information to initiate
                                a bank transfer and fund your account.
                            </p>
                            <Card className="border-primary-900/50 bg-primary-800/5 p-5">
                                <DataList
                                    items={bankDetails}
                                    labelClassName="text-xs font-light"
                                    valueClassName="text-sm font-normal"
                                    className="space-y-5"
                                />
                            </Card>
                            <div className={"mt-8"}>
                                <Disclaimer />
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-5">
                            <p className="text-sm text-gray-500">
                                Enter a valid phone number that you want to make
                                mobile money payment with
                            </p>

                            <CustomPhoneInput
                                control={control}
                                name={"phone"}
                            />
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default PaymentMethod;
