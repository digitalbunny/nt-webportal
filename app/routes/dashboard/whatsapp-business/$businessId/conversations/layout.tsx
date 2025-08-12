import { GeneralErrorBoundary } from "~/components/error-boundary";
import { Outlet } from "react-router";
import WBConversationList from "~/routes/dashboard/whatsapp-business/$businessId/conversations/conversation-list";

const WBConversationsLayout = () => {
    return (
        <section className="grid h-full grid-cols-4 overflow-hidden">
            <div
                className={
                    "flex h-full flex-col overflow-hidden border-r border-gray-200"
                }
            >
                <h1 className={"flex-shrink-0 p-4 text-lg font-medium"}>
                    Whatsapp Business
                </h1>

                <WBConversationList />
            </div>
            <div
                className={
                    "no-scrollbar col-span-3 flex h-full flex-col overflow-hidden"
                }
            >
                <Outlet />
            </div>
        </section>
    );
};

export default WBConversationsLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
