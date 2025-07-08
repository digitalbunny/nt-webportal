import { CacheClient, CacheProvider } from "r3-utils/cache";
import {
    data,
    isRouteErrorResponse,
    Links,
    type LoaderFunctionArgs,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration,
    useLocation,
} from "react-router";
import AlertProvider from "~/providers/alerts";
import { getToast } from "remix-toast";
import Notify from "~/components/notify";
import ProgressModal from "~/components/progress-modal";
import { ProgressModalProvider } from "~/providers/progress-modal-provider";
import type { ReactNode } from "react";
import type { Route } from "./+types/root";
import stylesheet from "~/styles/tailwind.css?url";

export const links: Route.LinksFunction = () => [
    { href: "https://fonts.googleapis.com", rel: "preconnect" },
    {
        crossOrigin: "anonymous",
        href: "https://fonts.gstatic.com",
        rel: "preconnect",
    },
    {
        href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
        rel: "stylesheet",
    },
    { href: stylesheet, rel: "stylesheet" },
];

export function Layout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <head>
                <meta charSet="utf-8" />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
                <Meta />
                <Links />
            </head>
            <body>
                {children}
                <div id="progress-modal-portal" />
                <ScrollRestoration />
                <Scripts />
            </body>
        </html>
    );
}

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const { toast, headers } = await getToast(request);
    return data(
        {
            toast,
        },
        { headers }
    );
};

const cacheClient = new CacheClient();
export default function App({ loaderData }: Route.ComponentProps) {
    const { toast } = loaderData;

    const location = useLocation();
    const EXCLUDED_PATH = "/dashboard/ai-chatbot/new/awaiting-training";
    const shouldRenderProgressModal = location.pathname !== EXCLUDED_PATH;

    return (
        <CacheProvider cacheClient={cacheClient}>
            <ProgressModalProvider>
                <AlertProvider>
                    <Outlet />
                    {toast && <Notify toast={toast} />}
                    {shouldRenderProgressModal && <ProgressModal />}
                </AlertProvider>
            </ProgressModalProvider>
        </CacheProvider>
    );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
    let message = "Oops!";
    let details = "An unexpected error occurred.";
    let stack: string | undefined;

    if (isRouteErrorResponse(error)) {
        message = error.status === 404 ? "404" : "Error";
        details =
            error.status === 404
                ? "The requested page could not be found."
                : error.statusText || details;
    } else if (import.meta.env.DEV && error && error instanceof Error) {
        details = error.message;
        stack = error.stack;
    }

    return (
        <main className="container mx-auto p-4 pt-16">
            <h1>{message}</h1>
            <p>{details}</p>
            {stack && (
                <pre className="w-full overflow-x-auto p-4">
                    <code>{stack}</code>
                </pre>
            )}
        </main>
    );
}
