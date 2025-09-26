import { IntegrationIcon, RingSpinnerIcon } from "~/components/icons";
import { Outlet, useParams } from "react-router";
import Hide from "~/components/hide";
import InsureData from "~/components/insure-data";
import Modal from "~/components/modal";
import { useGetChatbotPlatformDetails } from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/$platformId/resources";
import useRouteModal from "~/hooks/useRouteModal";

const WhatsappIntegrationLayout = () => {
    const { chatbotId } = useParams();
    const { platformDetails, isLoadingPlatform } =
        useGetChatbotPlatformDetails();

    const { open, closeModal } = useRouteModal({
        navigateTo: {
            url: `/dashboard/ai-chatbot/${chatbotId}/integrations`,
        },
    });

    return (
        <Modal onClose={closeModal} isOpen={open}>
            <Modal.Panel>
                <InsureData
                    data={platformDetails?.data}
                    loading={isLoadingPlatform}
                    loadingElement={
                        <>
                            <Modal.Head
                                icon={<IntegrationIcon className={"size-8"} />}
                                onClose={closeModal}
                                title={"Platform Integration Loading"}
                            />
                            <Modal.Content className={"center h-60 w-[30vw]"}>
                                <RingSpinnerIcon className={"size-12"} />
                            </Modal.Content>
                        </>
                    }
                >
                    {(platform) => (
                        <>
                            <Modal.Head
                                icon={
                                    <img
                                        alt={`${platform.name} Logo`}
                                        src={platform.logoUrl}
                                        className="border-primary-100 size-12 rounded-full border"
                                    />
                                }
                                onClose={closeModal}
                                title={platform.name}
                                description={
                                    "Welcome to chatbot platform integration."
                                }
                            />

                            <Modal.Content className={"w-[30vw]"}>
                                <Hide condition={!platform.available}>
                                    <Outlet context={{ closeModal }} />
                                </Hide>
                                <Hide condition={!!platform.available}>
                                    <div
                                        className={
                                            "bg-primary-50 space-y-2 rounded-lg px-2 py-10 text-center"
                                        }
                                    >
                                        <h3 className={"text-lg font-medium"}>
                                            Coming Soon
                                        </h3>
                                        <p className={"text-sm"}>
                                            {`We are currently finalizing this
                                            platform. It will be available once it
                                            is complete. You can add it to your
                                            wishlist to be notified when it's ready.`}
                                        </p>
                                    </div>
                                </Hide>
                            </Modal.Content>
                        </>
                    )}
                </InsureData>
            </Modal.Panel>
        </Modal>
    );
};

export default WhatsappIntegrationLayout;
