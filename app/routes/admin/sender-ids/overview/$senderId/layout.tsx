import { GeneralErrorBoundary } from "~/components/error-boundary";
import { Outlet } from "react-router";
import { SlideOver } from "~/components/slider-over/slide-over";
import useRouteModal from "~/hooks/useRouteModal";

const SenderIdOverviewDetailLayout = () => {
    const { open, closeModal } = useRouteModal();

    return (
        <SlideOver open={open} onClose={closeModal}>
            <SlideOver.Panel className="space-y-8 overflow-y-scroll">
                <Outlet />
            </SlideOver.Panel>
        </SlideOver>
    );
};

export default SenderIdOverviewDetailLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
