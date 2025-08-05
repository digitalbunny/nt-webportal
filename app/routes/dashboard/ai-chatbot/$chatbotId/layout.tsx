import { type LoaderFunctionArgs, Outlet, useLoaderData } from "react-router";
import { AlertContainer } from "~/providers/alerts";
import { auth } from "~/utils/singletons";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import Navbar from "~/routes/dashboard/ai-chatbot/layouts/navbar";
import React from "react";
import Sidebar from "~/routes/dashboard/ai-chatbot/$chatbotId/layouts/sidebar";

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const user = await auth.requireUserOrRedirect(request);
    return { request, user };
};

const AIDashboardLayout = () => {
    const { user } = useLoaderData<typeof loader>();

    return (
        <>
            <AlertContainer />
            <section className={"overflow-hidde relative flex h-full"}>
                <Sidebar />
                <div className="flex h-auto flex-1 flex-col overflow-hidden">
                    <Navbar user={user} />
                    <div className="flex h-full flex-col overflow-hidden rounded-tl-2xl border-t border-l border-gray-200">
                        <Outlet />
                    </div>
                </div>
            </section>
        </>
    );
};

export default AIDashboardLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
