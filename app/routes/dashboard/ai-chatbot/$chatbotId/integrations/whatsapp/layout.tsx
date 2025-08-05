import { Outlet, useParams } from "react-router";
import Modal from "~/components/modal";
import useRouteModal from "~/hooks/useRouteModal";

const WhatsappIntegrationLayout = () => {
    const { chatbotId } = useParams();
    const { open, closeModal } = useRouteModal({
        navigateTo: {
            url: `/dashboard/ai-chatbot/${chatbotId}/integrations/whatsapp`,
        },
    });
    return (
        <Modal onClose={closeModal} isOpen={open}>
            <Modal.Panel>
                <Modal.Head
                    icon={
                        <img
                            alt={"Whatsapp Logo"}
                            src="https://static.vecteezy.com/system/resources/previews/018/930/748/original/whatsapp-logo-whatsapp-icon-whatsapp-transparent-free-png.png"
                            className="border-primary-100 size-12 rounded-full border"
                        />
                    }
                    onClose={closeModal}
                    title={"Whatsapp Integration"}
                    description={"Welcome to chatbot whatsapp integration."}
                />

                <Modal.Content>
                    <Outlet context={{ closeModal }} />
                </Modal.Content>
            </Modal.Panel>
        </Modal>
    );
};

export default WhatsappIntegrationLayout;
