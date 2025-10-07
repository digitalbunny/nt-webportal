import { AlertContainer } from "~/providers/alerts";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { Outlet } from "react-router";

const AIChatbotLayout = () => {
    return (
        <>
            <AlertContainer />
            <section className={"relative h-full w-full overflow-x-hidden"}>
                <Outlet />
            </section>
        </>
    );
};

export default AIChatbotLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
