import Modal from "~/components/modal";
import { ModalFormError } from "~/components/modal/modal-form-error";
import { useNavigationState } from "r3-utils/hooks";
import useRouteModal from "~/hooks/useRouteModal";

export type SaveApiKeyProps = {
    data: string;
};

const SaveApiKey = () => {
    const { closeModal } = useRouteModal();
    const { isBusy } = useNavigationState();

    return (
        <>
            <Modal.Head
                title={"Save Your Secret Key"}
                description="Please ensure the secure storage of the Secret Key. Retrieval of the generated key will not be possible upon navigating away from this screen."
                onClose={closeModal}
            />
            <Modal.Content className="space-y-6">
                <ModalFormError />
            </Modal.Content>
            <Modal.Footer submitLabel={"Done"} isSubmitting={isBusy} />
        </>
    );
};

export default SaveApiKey;
