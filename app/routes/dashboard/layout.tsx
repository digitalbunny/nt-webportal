import { type LoaderFunctionArgs, Outlet, useLoaderData } from "react-router";
import { AlertContainer } from "~/providers/alerts";
import { auth } from "~/utils/singletons";
import AuthLayout from "~/routes/dashboard/auth-layout";
import ChatBubbleCard from "~/components/cards/chat-bubble-card";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InfoBanner from "~/components/info-banner";
import Navbar from "~/routes/dashboard/layouts/navbar";
import Sidebar from "~/routes/dashboard/layouts/sidebar";

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const user = await auth.requireUserOrRedirect(request);

    return { request, user };
};

const DashboardLayout = () => {
    const { user } = useLoaderData<typeof loader>();

    return (
        <AuthLayout authUser={user}>
            <AlertContainer />
            <section className={"relative flex h-screen"}>
                <Sidebar />
                <section className="flex h-auto flex-1 flex-col overflow-hidden">
                    <InfoBanner />
                    <Navbar user={user} />
                    <section className="h-full overflow-y-scroll">
                        <Outlet />
                    </section>
                </section>
                <ChatBubbleCard className="absolute right-10 bottom-10 z-20" />
            </section>
        </AuthLayout>
    );
};

export default DashboardLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
