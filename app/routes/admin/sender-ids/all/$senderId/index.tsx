import { GeneralErrorBoundary } from "~/components/error-boundary";
import SenderIdBasicDetails from "~/routes/admin/sender-ids/all/$senderId/sender-id-basic-details";
import UsageBreakDown from "~/routes/admin/sender-ids/all/$senderId/usage-breakdown";
import UserAssigned from "~/routes/admin/sender-ids/all/$senderId/user-assigned";

const SenderIdDetails = () => {
    return (
        <div className="flex h-full flex-wrap lg:flex-nowrap">
            <aside className="min-h-full w-1/4 overflow-y-scroll border-r border-gray-200">
                <SenderIdBasicDetails />
            </aside>

            <section className="min-h-full w-3/4 space-y-8 overflow-y-scroll p-5">
                <UserAssigned />
                <UsageBreakDown />
            </section>
        </div>
    );
};

export default SenderIdDetails;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
