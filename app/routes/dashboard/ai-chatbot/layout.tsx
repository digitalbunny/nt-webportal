import { AlertContainer } from "~/providers/alerts";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { Outlet } from "react-router";

const DashboardLayout = () => {
    return (
        <>
            <AlertContainer />
            <section className={"relative flex h-screen"}>
                <section className="flex h-auto flex-1 flex-col overflow-hidden">
                    <section className="h-full">
                        <Outlet />
                    </section>
                </section>
            </section>
        </>
    );
};

export default DashboardLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
