import { type ActionFunctionArgs, useActionData } from "react-router";
import {
    type PlanResponse,
    TabEnum,
    TabOptions,
} from "~/routes/dashboard/buy-messages/common";
import {
    useNavigationState,
    useSearchParamsState,
    useSubmitData,
} from "r3-utils/hooks";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import BasicButton from "~/components/buttons/basic-button";
import Disclaimer from "~/routes/dashboard/buy-messages/index/disclaimer";
import InputWithOptions from "~/routes/dashboard/buy-messages/index/input-with-options";
import { parseSearchParams } from "r3-utils/utils";
import PaymentMethod from "~/routes/dashboard/buy-messages/index/payment-method";
import PaymentPlan from "~/routes/dashboard/buy-messages/index/payment-plan";
import { QuestionCircleIcon } from "~/components/icons";
import { SlideOver } from "~/components/slider-over/slide-over";
import { useBuyMessages } from "~/routes/dashboard/buy-messages/use-buy-messages";
import { useEffect } from "react";
import { usePaymentRequest } from "~/routes/dashboard/buy-messages/pay";
import useRouteModal from "~/hooks/useRouteModal";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const q = parseSearchParams<{ tab: string }>(request.url);

    const url =
        q.tab == TabEnum.AMOUNT
            ? "/payments/sms-credits/amount-based/plans"
            : "/payments/sms-credits/quantity-based/plans";

    const response = await apiRequest.post(url);
    return response;
};

const BuyMessages = () => {
    const actionData = useActionData();
    const submit = useSubmitData();

    const [searchParam, setSearchParam] = useSearchParamsState<{
        tab: string;
    }>();
    const { isSubmitting } = useNavigationState();
    const { open, closeModal } = useRouteModal();
    const { amount, setAmount, phone, paymentOption, isAmountTab } =
        useBuyMessages();
    const { pay, isProcessing } = usePaymentRequest();

    const plan = actionData?.data as PlanResponse | undefined;

    const handleTabChange = (id: string) => {
        setSearchParam({ tab: id });
        setAmount(0);
    };

    const handlePayment = () => {
        console.log("handling payment confirmation");
        if (phone && plan) {
            pay({
                phone_number: Number(phone),
                provider: paymentOption,
                quantity: isAmountTab ? plan.data.value : amount,
            });
        }
    };

    useEffect(() => {
        if (searchParam.tab == undefined) {
            setSearchParam({ tab: TabOptions[0].id });
        }
    }, []);

    useEffect(() => {
        if (amount !== 0) {
            if (isAmountTab && amount >= 30000) {
                submit({ value: amount });
            }
            if (amount >= 1500) {
                submit({ value: amount });
            }
        }
    }, [amount]);

    return (
        <SlideOver open={open} onClose={closeModal}>
            <SlideOver.Panel className="overflow-y-scroll">
                <SlideOver.Header className="mb-5 border-b border-zinc-200">
                    <div className="flex items-center gap-2">
                        <h2 className="text-xl font-medium">
                            Recharge Balance
                        </h2>
                        <QuestionCircleIcon className="h-5 w-5 text-gray-400" />
                    </div>
                </SlideOver.Header>

                <SlideOver.Content>
                    <div className="flex flex-col gap-6">
                        <section className="flex gap-2">
                            {TabOptions.map((options) => (
                                <BasicButton
                                    intent={
                                        searchParam.tab === options.id
                                            ? "primary"
                                            : "ghost"
                                    }
                                    type="button"
                                    onClick={() => handleTabChange(options.id)}
                                    key={options.id}
                                >
                                    {options.name}
                                </BasicButton>
                            ))}
                        </section>

                        <InputWithOptions isSubmitting={isSubmitting} />

                        <PaymentPlan
                            rate={plan?.data.price_per_sms ?? 0}
                            messages={plan?.data.value ?? 0}
                            amount={plan?.data.base_amount ?? 0}
                            isPrice={isAmountTab}
                            isLoading={isSubmitting}
                        />

                        <PaymentMethod />

                        <Disclaimer />
                    </div>
                </SlideOver.Content>

                <SlideOver.Footer className="flex justify-end space-x-3 px-4">
                    <BasicButton
                        type="button"
                        intent="ghost"
                        onClick={closeModal}
                        className="border-none bg-gray-200 px-4 py-2 text-gray-500 hover:bg-gray-200"
                    >
                        Cancel
                    </BasicButton>
                    <BasicButton
                        type="button"
                        intent="primary"
                        className="px-4 py-2"
                        onClick={handlePayment}
                        loading={isProcessing}
                    >
                        Make Payment
                    </BasicButton>
                </SlideOver.Footer>
            </SlideOver.Panel>
        </SlideOver>
    );
};

export default BuyMessages;
