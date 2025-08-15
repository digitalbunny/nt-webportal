import { Outlet, useNavigate } from "react-router";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Modal from "~/components/modal";
import useRouteModal from "~/hooks/useRouteModal";

const NewApiKeyFormLayout = () => {
    const { open, closeModal } = useRouteModal();
    const navigate = useNavigate();

    const handleClose = () => {
        closeModal();
        navigate(-1);
    };
    return (
        <Modal isOpen={open} onClose={handleClose}>
            <Modal.Panel className="w-full md:max-w-md">
                <Outlet context={{ handleClose }} />
            </Modal.Panel>
        </Modal>
    );
};

export default NewApiKeyFormLayout;
export const ErrorBoundary = () => {
    return (
        <GeneralErrorBoundary
            className={"h-auto w-full rounded-xl px-10 py-4"}
        />
    );
};
