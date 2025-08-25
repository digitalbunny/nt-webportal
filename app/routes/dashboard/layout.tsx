import {
    data,
    type LoaderFunctionArgs,
    Outlet,
    useLoaderData,
} from "react-router";
import { auth } from "~/utils/singletons";
import AuthLayout from "~/routes/dashboard/auth-layout";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Sidebar from "~/routes/dashboard/layouts/sidebar";

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const user = await auth.requireUserOrRedirect(request);

    return data({ request, user });
};

const DashboardLayout = () => {
    const { user } = useLoaderData<typeof loader>();

    return (
        <AuthLayout authUser={user}>
            <section className={"relative flex h-screen overflow-hidden"}>
                <Sidebar />
                <div className="h-full flex-1 overflow-hidden">
                    <Outlet />
                </div>
            </section>
        </AuthLayout>
    );
};

export default DashboardLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
