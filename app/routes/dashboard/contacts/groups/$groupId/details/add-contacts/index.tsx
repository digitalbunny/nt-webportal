import {
    useNavigationState,
    useSearchParamsState,
    useSubmitData,
} from "r3-utils/hooks";
import type { ActionFunctionArgs } from "react-router";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import Avatar from "~/components/avatar";
import AvatarCard from "~/components/cards/avatar-card";
import BasicButton from "~/components/buttons/basic-button";
import { cn } from "~/utils";
import ContactCardlLoader from "~/routes/dashboard/contacts/groups/$groupId/details/add-contacts/loading-elements";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import Modal from "~/components/modal";
import { ModalFormError } from "~/components/modal/modal-form-error";
import SearchBox from "~/components/search-box";
import { toast } from "sonner";
import { useGetContacts } from "~/routes/dashboard/contacts/all/resources";
import useRouteModal from "~/hooks/useRouteModal";
import { useState } from "react";

export const action = async ({ request, params }: ActionFunctionArgs) => {
    const groupId = String(params.groupId);
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.post(`/groups/${groupId}/add-contacts`, {
        onErrorRedirectUrl: `/dashboard/contacts/groups/${groupId}/details`,
        onSuccessRedirectUrl: `/dashboard/contacts/groups/${groupId}/details`,
        successMessage: "Successfully added contacts",
    });
};

const AddContact = () => {
    const submit = useSubmitData();

    const { open, closeModal } = useRouteModal();
    const { isSubmitting } = useNavigationState();

    const [searchParams] = useSearchParamsState();
    const [contactIds, setContactIds] = useState<number[]>([]);

    const { contacts, isLoading } = useGetContacts({ ...searchParams });

    const handleSubmit = () => {
        if (contactIds.length == 0) {
            return toast.error("Please select at least on number");
        }

        submit({ contact_ids: contactIds });
    };

    const hasContact = (contactId: number) =>
        contactIds.find((id) => id === contactId);

    const addOrRemoveContact = (contactId: number) => {
        setContactIds(
            (prevItems) =>
                prevItems.includes(contactId)
                    ? prevItems.filter((i) => i !== contactId) // remove if it exists
                    : [...prevItems, contactId] // add if it doesn't exist
        );
    };

    return (
        <Modal isOpen={open} onClose={closeModal}>
            <Modal.Panel className="w-full md:max-w-2xl">
                <Modal.Head
                    title="Add Contact To Group"
                    description="Select contacts below and click add to group"
                    onClose={closeModal}
                />

                <Modal.Content className="space-y-8">
                    <ModalFormError />

                    <SearchBox className="text-sm" />

                    <InsureData
                        data={contacts?.data}
                        loading={isLoading}
                        loadingElement={<ContactCardlLoader />}
                    >
                        {(contacts) => (
                            <div className="grid grid-cols-2 gap-2">
                                {contacts.map((contact) => (
                                    <label
                                        htmlFor={String(contact.id)}
                                        className="flex w-full gap-2"
                                        key={contact.id}
                                    >
                                        <input
                                            type="radio"
                                            name="contact"
                                            id={String(contact.id)}
                                            value={contact.id}
                                            key={contact.id}
                                            onChange={() =>
                                                addOrRemoveContact(
                                                    Number(contact.id)
                                                )
                                            }
                                            // checked={option.value == paymentOption}
                                            className="hidden"
                                        />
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
                                            className={cn(
                                                "w-full rounded-xl border border-gray-200 px-4 py-3",
                                                hasContact(
                                                    Number(contact.id)
                                                ) &&
                                                    "border-secondary-500 bg-secondary-700/10"
                                            )}
                                            key={contact.id}
                                        ></AvatarCard>
                                    </label>
                                ))}
                            </div>
                        )}
                    </InsureData>

                    <div className={"flex justify-end gap-4"}>
                        <BasicButton
                            type="button"
                            intent="ghost"
                            onClick={closeModal}
                        >
                            Cancel
                        </BasicButton>
                        <BasicButton
                            type="button"
                            intent="primary"
                            onClick={handleSubmit}
                            loading={isSubmitting}
                        >
                            Add Contacts
                        </BasicButton>
                    </div>
                </Modal.Content>
            </Modal.Panel>
        </Modal>
    );
};

export default AddContact;

export const ErrorBoundary = () => {
    return (
        <GeneralErrorBoundary
            className={"h-auto w-full rounded-xl px-10 py-4"}
        />
    );
};
