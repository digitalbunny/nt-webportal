import { AlertContainer } from "~/providers/alerts";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { Outlet } from "react-router";

const DashboardLayout = () => {
    return (
        <>
            <AlertContainer />
            <section className={"relative h-full w-full overflow-hidden"}>
                <Outlet />
            </section>
        </>
    );
};

export default DashboardLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
