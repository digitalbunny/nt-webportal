import DataList, { type DataListItemProps } from "~/components/data-list";
import { type UserTypeEnum, UserTypeMap } from "~/constants";
import { ArrowLeftIcon } from "~/components/icons";
import Avatar from "~/components/avatar";
import Badge from "~/components/badge";
import { CalendarIcon } from "@heroicons/react/24/outline";
import LinkButton from "~/components/buttons/link-button";
import type { UserType } from "~/api/auth/schemas";

export type UserBasicDetailsProps = {
    user: UserType;
};

const UserBasicDetails = ({ user }: UserBasicDetailsProps) => {
    const userType = UserTypeMap[user.roleId as UserTypeEnum];

    const basicDetails: DataListItemProps[] = [
        {
            label: "Customer Category",
            value: `${userType}`,
        },
        {
            label: "Business Name",
            value: `Business`,
        },
        {
            label: "Date Created",
            value: (
                <div className="flex items-center gap-2">
                    <CalendarIcon className="size-4" />
                    <span>{new Date(user.createdAt).toDateString()}</span>
                </div>
            ),
        },
    ];

    const contactInfo: DataListItemProps[] = [
        {
            label: "Mobile",
            value: `${user.phone}`,
        },
        {
            label: "Email",
            value: `${user.email}`,
        },
        {
            label: "Region",
            value: `Dar es salaam`,
        },
        {
            label: "Address",
            value: `${user.address}`,
        },
    ];

    return (
        <div className="flex flex-col space-y-5 p-5">
            <LinkButton
                href="/admin/users"
                intent="ghost"
                className="border-none"
                leftIcon={<ArrowLeftIcon className="size-4" />}
            >
                Back to customers
            </LinkButton>

            <div className="divide-y divide-gray-200">
                <header className="flex flex-col items-center gap-4 py-5 text-sm text-gray-600">
                    <Avatar
                        url={user?.profileImage ?? ""}
                        size={80}
                        name={`${user?.lastName} ${user?.lastName}`}
                    />
                    <div className="space-y-2 text-center">
                        <p>ID: {user.id}</p>

                        <Badge
                            intent={user.statusId.intent}
                            className="px-2.5 py-1"
                        >
                            {user.statusId.label}
                        </Badge>
                        <p>Last login: 2 days ago</p>
                    </div>
                </header>

                <section className="space-y-5 py-5">
                    <h4 className="text-sm font-medium">Customer Details</h4>

                    <DataList
                        horizontal={false}
                        items={basicDetails}
                        labelClassName="text-xs text-gray-500 font-light"
                        valueClassName="text-sm font-normal"
                        className="space-y-4"
                    />
                </section>

                <section className="space-y-5 py-5">
                    <h4 className="text-sm font-medium">Customer Contacts</h4>

                    <DataList
                        horizontal={false}
                        items={contactInfo}
                        labelClassName="text-xs text-gray-500 font-light"
                        valueClassName="text-sm font-normal"
                        className="space-y-4"
                    />
                </section>
            </div>
        </div>
    );
};

export default UserBasicDetails;
