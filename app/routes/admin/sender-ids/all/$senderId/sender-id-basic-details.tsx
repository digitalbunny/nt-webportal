import DataList, { type DataListItemProps } from "~/components/data-list";
import { ArrowLeftIcon } from "~/components/icons";
import Badge from "~/components/badge";
import BasicButton from "~/components/buttons/basic-button";
import { CalendarIcon } from "@heroicons/react/24/outline";
import LinkButton from "~/components/buttons/link-button";

const SenderIdBasicDetails = () => {
    const basicDetails: DataListItemProps[] = [
        {
            label: "Owner",
            value: `Jane Doe`,
        },
        {
            label: "Type",
            value: `System`,
        },
        {
            label: "Date Created",
            value: (
                <div className="flex items-center gap-2">
                    <CalendarIcon className="size-4" />
                    <span>{new Date().toDateString()}</span>
                </div>
            ),
        },
        {
            label: "Sample Text",
            value: `Hello from notify`,
        },
    ];

    return (
        <div className="flex flex-col space-y-5 p-5">
            <LinkButton
                href="/admin/sender-ids/all"
                intent="ghost"
                className="border-none"
                leftIcon={<ArrowLeftIcon className="size-4" />}
            >
                Back to Sender ID`s
            </LinkButton>

            <div className="divide-y divide-gray-200">
                <header className="flex flex-col items-center space-y-2 py-5 text-center text-sm text-gray-600">
                    <h1>Notify ID</h1>

                    <Badge intent={"info"} className="px-2.5 py-1">
                        {"Pending"}
                    </Badge>

                    <p>Last used: 2 days ago</p>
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
