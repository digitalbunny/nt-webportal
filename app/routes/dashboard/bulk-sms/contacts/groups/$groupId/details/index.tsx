import { Outlet, useParams } from "react-router";
import Avatar from "~/components/avatar";
import AvatarCard from "~/components/cards/avatar-card";
import { ContactCardlLoader } from "~/routes/dashboard/bulk-sms/contacts/groups/$groupId/index/loading-elements";
import { Fragment } from "react/jsx-runtime";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import IconButton from "~/components/buttons/icon-button";
import InsureData from "~/components/insure-data";
import LinkButton from "~/components/buttons/link-button";
import Pagination from "~/components/pagination";
import SearchBox from "~/components/search-box";
import { SlideOver } from "~/components/slider-over/slide-over";
import { TrashIcon } from "~/components/icons";
import { useGetGroupContacts } from "~/routes/dashboard/bulk-sms/contacts/groups/$groupId/resources/group-contacts";
import { useGetGroupDetail } from "~/routes/dashboard/bulk-sms/contacts/groups/$groupId/resources";
import { useRemoveContact } from "~/routes/dashboard/bulk-sms/contacts/groups/$groupId/remove-contacts";
import { useState } from "react";

const ContactGroupDetail = () => {
    const { groupId } = useParams();

    const [search, setSearch] = useState<string | null>();
    const [page, setPage] = useState<number>(1);
    const { group } = useGetGroupDetail({
        contactGroupId: String(groupId),
    });

    const { contacts, isLoading } = useGetGroupContacts({
        contactGroupId: String(groupId),
        page: String(page),
        q: search ?? undefined,
    });

    const { remove } = useRemoveContact();

    const totalRecords = contacts?.pagination.total ?? 0;

    const summaryInfo: Array<{ label: string; value: string }> = [
        {
            label: "Created Date",
            value: new Date(group?.data.created_at ?? "").toLocaleDateString(),
        },
        {
            label: "Total Contacts",
            value: `${group?.data.contacts_count ?? 0}`,
        },
    ];

    const handleRemove = async (contactId: number) => {
        await remove(Number(groupId), [contactId]);
    };

    return (
        <>
            <Outlet />

            <SlideOver.Header className="mb-5 border-b border-gray-200">
                <h2 className="font-semibold">{group?.data.name ?? ""}</h2>
            </SlideOver.Header>
            <SlideOver.Content>
                <div className="space-y-8">
                    <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {summaryInfo.map((item, index) => (
                            <div
                                className="space-y-2 rounded-md border border-gray-200 p-3 shadow-xs"
                                key={index}
                            >
                                <p className="text-xs text-gray-600">
                                    {item.label}
                                </p>
                                <p className="font-semibold">{item.value}</p>
                            </div>
                        ))}
                    </section>

                    <section className="space-y-2 text-sm">
                        <h4 className={"font-medium"}>Description</h4>
                        <p className="text-gray-500">
                            {group?.data.description ?? ""}
                        </p>
                    </section>

                    <section className="space-y-4">
                        <div className="flex items-center justify-between gap-4">
                            <h4 className={"text-sm font-semibold"}>
                                Contact List
                            </h4>

                            <LinkButton
                                href={`/dashboard/contacts/groups/${groupId}/details/add-contacts`}
                                intent="primary"
                                className="text-xs"
                            >
                                Add Contacts
                            </LinkButton>
                        </div>

                        <div className="flex justify-end">
                            <SearchBox
                                className="text-sm"
                                onChange={setSearch}
                            />
                        </div>

                        <div className="space-y-2">
                            <InsureData
                                data={contacts?.data}
                                loading={isLoading}
                                loadingElement={<ContactCardlLoader />}
                            >
                                {(data) => {
                                    return (
                                        <Fragment>
                                            {data.map((contact) => (
                                                <AvatarCard
                                                    title={contact.names}
                                                    description={contact.number}
                                                    titleClassName="text-sm font-semibold"
                                                    avatar={
                                                        <Avatar
                                                            name={contact.names}
                                                            size={40}
                                                            className="rounded-full"
                                                        />
                                                    }
                                                    className="rounded-xl border border-gray-200 px-4 py-3"
                                                    key={contact.id}
                                                >
                                                    <IconButton
                                                        onClick={() =>
                                                            handleRemove(
                                                                contact.id
                                                            )
                                                        }
                                                        icon={
                                                            <TrashIcon className="size-5" />
                                                        }
                                                        className="border-none p-0"
                                                    />
                                                </AvatarCard>
                                            ))}
                                        </Fragment>
                                    );
                                }}
                            </InsureData>
                        </div>

                        <Pagination
                            totalCount={totalRecords}
                            pageSize={10}
                            onPageChange={setPage}
                        />
                    </section>
                </div>
            </SlideOver.Content>
            <SlideOver.Footer className={"grid grid-cols-2 gap-6"}>
                <div></div>
            </SlideOver.Footer>
        </>
    );
};

export default ContactGroupDetail;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
