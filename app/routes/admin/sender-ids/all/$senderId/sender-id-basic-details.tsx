import DataList, { type DataListItemProps } from "~/components/data-list";
import { ArrowLeftIcon } from "~/components/icons";
import Badge from "~/components/badge";
import BasicButton from "~/components/buttons/basic-button";
import { CalendarIcon } from "@heroicons/react/24/outline";
import LinkButton from "~/components/buttons/link-button";
import { useGetSenderIdDetails } from "~/routes/admin/sender-ids/all/$senderId/resources";
import { useSuspendSenderId } from "~/routes/admin/sender-ids/all/$senderId/suspend";

const SenderIdBasicDetails = () => {
    const { senderIdDetails } = useGetSenderIdDetails();

    const { handleSuspend, isSuspending } = useSuspendSenderId();
    const basicDetails: DataListItemProps[] = [
        {
            label: "Owner",
            value: senderIdDetails?.data.ownerName,
        },
        {
            label: "Type",
            value: senderIdDetails?.data.access.label,
        },
        {
            label: "Date Created",
            value: (
                <div className="flex items-center gap-2">
                    <CalendarIcon className="size-4" />
                    <span>{senderIdDetails?.data.createdAt}</span>
                </div>
            ),
        },
        {
            label: "Sample Text",
            value: senderIdDetails?.data.sample,
        },
    ];

    return (
        <div className="flex flex-col p-5">
            <LinkButton
                href="/admin/sender-ids/all"
                intent="ghost"
                className="border-none"
                leftIcon={<ArrowLeftIcon className="size-4" />}
            >
                Back to Sender ID`s
            </LinkButton>

            <div className="divide-y divide-gray-200">
                <header className="flex flex-col items-center space-y-4 pt-2 pb-4 text-center text-sm text-gray-600">
                    <h1 className={"text-2xl font-semibold"}>
                        {senderIdDetails?.data.name}
                    </h1>
                    <Badge
                        intent={senderIdDetails?.data.statusId.intent ?? "info"}
                        className="px-2.5 py-1"
                    >
                        {senderIdDetails?.data.statusId.label}
                    </Badge>
                    <p>Last used: {senderIdDetails?.data.updatedAt}</p>
                </header>

                <section className="space-y-5 py-5">
                    <h4 className="text-sm font-medium">Details</h4>

                    <DataList
                        horizontal={false}
                        items={basicDetails}
                        labelClassName="text-xs text-gray-500 font-light"
                        valueClassName="text-sm font-normal"
                        className="space-y-4"
                    />
                </section>

                <section className="space-y-5 py-5">
                    <h4 className="text-sm font-medium">Actions</h4>

                    <div>
                        <BasicButton
                            type="button"
                            intent="ghost"
                            className="text-primary bg-primary-50 hover:bg-primary-100"
                            onClick={handleSuspend}
                            loading={isSuspending}
                        >
                            Suspend Sender Id
                        </BasicButton>
                    </div>
                </section>

                <section className="space-y-5 py-5">
                    <img
                        src="/images/mail-grid.png"
                        alt="sender-id"
                        className="mx-auto size-40"
                    />
                </section>
            </div>
        </div>
    );
};

export default SenderIdBasicDetails;
