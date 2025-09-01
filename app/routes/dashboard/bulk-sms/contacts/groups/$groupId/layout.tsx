import ExcludeRouteFromLayout from "~/components/exclude-route-from-layout";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { Outlet } from "react-router";
import { SlideOver } from "~/components/slider-over/slide-over";
import useRouteModal from "~/hooks/useRouteModal";

const ContactGroupDetailLayout = () => {
    const { open, closeModal } = useRouteModal({
        navigateTo: {
            url: "/dashboard/bulk-sms/contacts/groups",
        },
    });

    return (
        <SlideOver open={open} onClose={closeModal}>
            <SlideOver.Panel className="space-y-8 overflow-y-scroll">
                <Outlet />
            </SlideOver.Panel>
        </SlideOver>
    );
};

const ContactGroupDetailLayoutPage = () => {
    return (
        <ExcludeRouteFromLayout
            route={["edit"]}
            layout={ContactGroupDetailLayout}
        />
    );
};

export default ContactGroupDetailLayoutPage;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
