import type { ApiKeyResponse } from "~/routes/dashboard/bulk-sms/api/types";
import Card from "~/components/card";
import CopyButton from "~/components/buttons/copy-button";
import Modal from "~/components/modal";
import { useNavigationState } from "r3-utils/hooks";
import useRouteModal from "~/hooks/useRouteModal";

export type SaveApiKeyProps = {
    data?: ApiKeyResponse;
    onClose: () => void;
};

const SaveApiKey = ({ data, onClose }: SaveApiKeyProps) => {
    const { closeModal } = useRouteModal();
    const { isBusy } = useNavigationState();

    const handleClose = onClose || closeModal;

    return (
        <>
            <Modal.Head title={"Save Your Secret Key"} onClose={handleClose} />
            <Modal.Content className="space-y-6">
                <div>
                    <p className={"text-xs"}>
                        Please ensure the secure storage of the Secret Key.
                        Retrieval of the generated key will not be possible upon
                        navigating away from this screen.
                    </p>
                </div>
                <Card className={"p-0"}>
                    <div
                        className={
                            "border-primary-100 flex justify-between border-b px-4 py-2"
                        }
                    >
                        <h1 className={"text-sm"}>Your API Token</h1>
                        <CopyButton textToCopy={data?.token ?? ""} />
                    </div>
                    <div className="flex flex-wrap overflow-x-auto p-4">
                        <p className="text-sm font-light break-all">
                            {data?.token}
                        </p>
                    </div>
                </Card>
            </Modal.Content>
            <Modal.Footer
                submitLabel={"Done"}
                onCancel={handleClose}
                onSave={handleClose}
                isSubmitting={isBusy}
            />
        </>
    );
};

export default SaveApiKey;
