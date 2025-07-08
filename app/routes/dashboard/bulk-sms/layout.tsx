import { type LoaderFunctionArgs, Outlet, useLoaderData } from "react-router";
import { AlertContainer } from "~/providers/alerts";
import { auth } from "~/utils/singletons";
import ChatBubbleCard from "~/components/cards/chat-bubble-card";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Navbar from "~/routes/dashboard/bulk-sms/layouts/navbar";
import Sidebar from "~/routes/dashboard/bulk-sms/layouts/sidebar";

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const user = await auth.requireUserOrRedirect(request);

    return { request, user };
};

const DashboardLayout = () => {
    const { user } = useLoaderData<typeof loader>();

    return (
        <>
            {/*<InfoBanner />*/}
            <AlertContainer />
            <section className={"relative flex h-screen"}>
                <Sidebar />
                <section className="flex h-auto flex-1 flex-col overflow-hidden">
                    <Navbar user={user} />
                    <section className="h-full overflow-y-scroll rounded-tl-2xl border-t border-l border-gray-200">
                        <Outlet />
                    </section>
                </section>
                <ChatBubbleCard className="absolute right-10 bottom-10 z-20" />
            </section>
        </>
    );
};

export default DashboardLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
