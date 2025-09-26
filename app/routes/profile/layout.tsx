import { type LoaderFunctionArgs, Outlet, useLoaderData } from "react-router";
import { AlertContainer } from "~/providers/alerts";
import { auth } from "~/utils/singletons";
import AuthLayout from "~/routes/dashboard/auth-layout";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InfoBanner from "~/components/info-banner";
import Navbar from "~/routes/profile/layouts/navbar";
import Sidebar from "~/routes/profile/layouts/sidebar";

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const user = await auth.requireUserOrRedirect(request);

    return { request, user };
};

const ProfileLayout = () => {
    const { user } = useLoaderData<typeof loader>();

    return (
        <AuthLayout authUser={user}>
            <section className={"flex h-screen flex-col"}>
                <InfoBanner />
                <AlertContainer />
                <Navbar user={user} />

                <section className={"relative flex h-full overflow-hidden"}>
                    <Sidebar />
                    <section className="flex h-full flex-1 flex-col overflow-y-scroll">
                        <Outlet />
                    </section>
                </section>
            </section>
        </AuthLayout>
    );
};

export default ProfileLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
