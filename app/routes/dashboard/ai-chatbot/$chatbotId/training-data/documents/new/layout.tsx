import { GeneralErrorBoundary } from "~/components/error-boundary";
import Modal from "~/components/modal";
import { Outlet } from "react-router";
import useRouteModal from "~/hooks/useRouteModal";

const DocumentFormLayout = () => {
    const { open, closeModal } = useRouteModal();

    return (
        <Modal isOpen={open} onClose={closeModal}>
            <Modal.Panel className="w-full md:max-w-lg">
                <Modal.Head
                    title={"Train with document"}
                    description={"Upload document file you train with"}
                    onClose={closeModal}
                />
                <Outlet />
            </Modal.Panel>
        </Modal>
    );
};

export default DocumentFormLayout;

export const ErrorBoundary = () => {
    return (
        <GeneralErrorBoundary
            className={"h-auto w-full rounded-xl px-10 py-4"}
        />
    );
};
