import { GeneralErrorBoundary } from "~/components/error-boundary";
import Modal from "~/components/modal";
import { Outlet } from "react-router";
import useRouteModal from "~/hooks/useRouteModal";

const TemplateLayout = () => {
    const { open, closeModal } = useRouteModal();

    return (
        <Modal isOpen={open} onClose={closeModal}>
            <Modal.Panel className="w-full md:max-w-2xl">
                <Modal.Head
                    title={"Select a template for your campaign"}
                    onClose={closeModal}
                />
                <Modal.Content>
                    <Outlet />
                </Modal.Content>
            </Modal.Panel>
        </Modal>
    );
};

export default TemplateLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
