import {
    type LoaderFunctionArgs,
    Outlet,
    redirect,
    useLoaderData,
} from "react-router";
import { AlertContainer } from "~/providers/alerts";
import { auth } from "~/utils/singletons";
import AuthLayout from "~/routes/admin/auth-layout";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Navbar from "~/routes/admin/layouts/navbar";
import Sidebar from "~/routes/admin/layouts/sidebar";

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const user = await auth.requireUserOrRedirect(request);
    if (user.role_id !== 1) {
        redirect("/dashboard");
    }

    return { request, user };
};

const AdminLayout = () => {
    const { user } = useLoaderData<typeof loader>();

    return (
        <AuthLayout authUser={user}>
            <AlertContainer />
            <section className={"relative flex h-screen"}>
                <Sidebar />

                <section className="flex h-auto flex-1 flex-col overflow-hidden">
                    <Navbar user={user} />
                    <section className="h-full overflow-y-scroll">
                        <Outlet />
                    </section>
                </section>
            </section>
        </AuthLayout>
    );
};

export default AdminLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
