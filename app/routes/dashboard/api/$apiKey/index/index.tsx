import Card from "~/components/card";
import Modal from "~/components/modal";
import useRouteModal from "~/hooks/useRouteModal";

const ApiKeyDetails = () => {
    const { closeModal } = useRouteModal();

    return (
        <>
            <Modal.Head title={"Your Secret API Key"} onClose={closeModal} />
            <Modal.Content>
                <Card className={"px-4"}>Hellooo</Card>
            </Modal.Content>
        </>
    );
};

export default ApiKeyDetails;
