import { type ActionFunctionArgs, Outlet, useRevalidator } from "react-router";
import DataList, { type DataListItemProps } from "~/components/data-list";
import { StickyNoteIcon } from "~/components/icons";

import { type QueryTabPanel, QueryTabs } from "~/components/tabs/query-tabs";
import useManageCampaignForm, {
    CampaignScheduleEnum,
    type TypeCompaignFormForm,
} from "~/routes/dashboard/bulk-sms/campaigns/new/manage-campaign-form";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import BalanceIndicator from "~/routes/dashboard/bulk-sms/campaigns/new/balance-indicator";
import BasicButton from "~/components/buttons/basic-button";
import Card from "~/components/card";
import { Fragment } from "react";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import LinkButton from "~/components/buttons/link-button";
import MessageBox from "~/components/message-box";
import renderFormField from "~/utils/render-form-field";
import Simulator from "~/routes/dashboard/bulk-sms/campaigns/new/mobile-simulator";
import { useGetBalance } from "~/routes/dashboard/bulk-sms/campaigns/resources/balances";
import { useGetContactGroups } from "~/routes/dashboard/bulk-sms/contacts/groups/resources";
import { useGetSenderIdList } from "~/routes/dashboard/bulk-sms/sender-ids/resources";

import { StackedCoinsIcon } from "~/components/icons";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.post("/campaigns/create", {
        onSuccessRedirectUrl: "/dashboard/campaigns/all",
        successMessage: "Successfully created the campaign",
    });
};

const queryTabItems: QueryTabPanel[] = [
    {
        id: CampaignScheduleEnum.none,
        name: "Immediately",
    },
    {
        id: CampaignScheduleEnum.daily,
        name: "Later",
    },
    {
        id: "recurring",
        name: "Recurring",
    },
];

const ComposeCampaign = () => {
    const submit = useSubmitData();

    const { isSubmitting } = useNavigationState();
    const { senderIds } = useGetSenderIdList();
    const { groups } = useGetContactGroups();
    const { balance } = useGetBalance();
    const revalidator = useRevalidator();
    const {
        handleSubmit,
        fields,
        laterFields,
        recurringFields,
        compaignName,
        message,
        frequency,
        sms,
        inputMessageCount,
        totalMessages,
        watch,
    } = useManageCampaignForm({
        groups: groups?.data ?? [],
        senderIds: senderIds?.data ?? [],
    });

    const selectedSenderId = watch("senderId");

    const isPUNGUZOSelected =
        senderIds?.data?.find((s) => s.id === Number(selectedSenderId))
            ?.name === "PUNGUZO";

    const hasLowMessages = totalMessages > (balance?.data.balance ?? 0);

    const handleRefreshBalance = () => {
        revalidator.revalidate();
    };

    const campaignDetails: DataListItemProps[] = [
        {
            label: "Compaign Name",
            value: compaignName ?? "e.g. VIP",
        },
        {
            label: "Sending",
            value:
                frequency == CampaignScheduleEnum.none
                    ? "Immediately"
                    : "Scheduled",
        },
    ];

    const onSubmit = (values: TypeCompaignFormForm) => {
        const data = {
            ...values,
            groupIds: values.groupIds.map((group) => group.value),
        };
        submit(data);
    };

    return (
        <div>
            <Outlet />

            <form
                className="flex flex-wrap justify-between gap-8 p-8 lg:flex-nowrap lg:px-16"
                onSubmit={handleSubmit(onSubmit)}
            >
                <section className="w-full lg:w-1/2">
                    <div className="space-y-8">
                        <Card className="space-y-8 rounded-xl p-5">
                            <div>
                                <h2 className="font-semibold lg:text-lg">
                                    Compose Campaign
                                </h2>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    {renderFormField(fields[0])}
                                    <p className="text-xs text-gray-500">
                                        Give your campaign a memorable name to
                                        easily identify it later
                                    </p>
                                </div>

                                <div className="space-y-2.5">
                                    {renderFormField(fields[1])}
                                </div>

                                <div className="space-y-2">
                                    {renderFormField(fields[2])}

                                    {isPUNGUZOSelected && (
                                        <div className="rounded-lg border border-green-200 bg-green-50 p-3">
                                            <p className="text-sm text-green-800">
                                                <strong>Note:</strong> PUNGUZO
                                                is for testing purposes only. To
                                                send actual messages, please{" "}
                                                <LinkButton
                                                    href="/dashboard/buy-messages"
                                                    intent="ghost"
                                                    rightIcon={
                                                        <StackedCoinsIcon className="size-4" />
                                                    }
                                                    className="rounded-sm border-0 p-0 font-medium hover:bg-transparent hover:text-amber-600"
                                                >
                                                    buy messages
                                                </LinkButton>
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-2.5">
                                    {renderFormField(fields[3])}

                                    <div className="flex items-center justify-between gap-3">
                                        <LinkButton
                                            href="templates"
                                            intent="ghost"
                                            leftIcon={
                                                <StickyNoteIcon className="size-4" />
                                            }
                                            className="hover:text-secondary-600 rounded-sm border-0 p-0 font-medium hover:bg-transparent"
                                        >
                                            Templates
                                        </LinkButton>

                                        <div className="text-[10px] text-gray-600">
                                            {sms.length !== 0
                                                ? `${sms.length}/160`
                                                : "0/0"}{" "}
                                            {" - "} {inputMessageCount}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Card>
                        <Card className="space-y-5 rounded-xl p-5">
                            <div>
                                <h2 className="font-semibold lg:text-lg">
                                    Schedule
                                </h2>
                                <p className="text-sm">Send the campaign</p>
                            </div>

                            <QueryTabs
                                tabs={queryTabItems}
                                panelClassName="mt-8"
                            >
                                <div></div>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    {laterFields.map((field) => (
                                        <Fragment key={field.name}>
                                            {renderFormField(field)}
                                        </Fragment>
                                    ))}
                                </div>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    {recurringFields.map((field) => (
                                        <Fragment key={field.name}>
                                            {renderFormField(field)}
                                        </Fragment>
                                    ))}
                                </div>
                            </QueryTabs>
                        </Card>

                        <div className="flex justify-start gap-4">
                            <BasicButton
                                type="submit"
                                intent="primary"
                                loading={isSubmitting}
                                className="w-full md:w-1/2"
                                disabled={hasLowMessages}
                            >
                                Send
                            </BasicButton>
                            {/* Enabled in the future when API is ready */}
                            {/* <BasicButton
                                type="button"
                                intent="ghost"
                                loading={isSubmitting}
                                className="w-full md:w-1/2 bg-gray-200 border-gray-200 text-gray-600"
                            >
                                Save as draft
                            </BasicButton> */}
                        </div>
                    </div>
                </section>

                <section className="w-full lg:w-2/5">
                    <div className="space-y-5">
                        <Card className="relative h-[22rem] overflow-hidden rounded-lg px-16 py-8">
                            <Simulator
                                label={compaignName}
                                content={message}
                                className="relative top-8"
                            />
                        </Card>

                        <MessageBox
                            intent="default"
                            className="space-y-3 rounded-lg"
                        >
                            <MessageBox.Header title={"Campaigns Details"} />
                            <DataList
                                items={campaignDetails}
                                className="space-y-4"
                            />
                        </MessageBox>

                        <BalanceIndicator
                            balance={balance?.data?.balance}
                            totalMessages={totalMessages}
                            onRefresh={handleRefreshBalance} // Make sure this is passed
                            isRefreshing={revalidator.state === "loading"}
                        />
                    </div>
                </section>
            </form>
        </div>
    );
};

export default ComposeCampaign;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
