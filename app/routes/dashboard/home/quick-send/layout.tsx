import { GeneralErrorBoundary } from "~/components/error-boundary";
import { Outlet } from "react-router";
import { SlideOver } from "~/components/slider-over/slide-over";
import useRouteModal from "~/hooks/useRouteModal";

const QuickSendLayout = () => {
    const { open, closeModal } = useRouteModal();

    return (
        <SlideOver open={open} onClose={closeModal}>
            <SlideOver.Panel className="h-full space-y-8 overflow-y-scroll">
                <Outlet context={{ onClose: closeModal }} />
            </SlideOver.Panel>
        </SlideOver>
    );
};

export default QuickSendLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
