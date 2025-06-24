import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import PurchaseHistory from "~/routes/admin/users/$userId/purchase-history";
import { useGetUserDetails } from "~/routes/admin/users/$userId/resources";
import UserBasicDetails from "~/routes/admin/users/$userId/user-basic-details";
import UserDetailLoader from "~/routes/admin/users/$userId/loading-elements";
import UserStatistics from "~/routes/admin/users/$userId/user-statistics";

const UserDetails = () => {
    const { userDetails, isLoading } = useGetUserDetails();

    return (
        <InsureData
            data={userDetails?.data}
            loading={isLoading}
            loadingElement={<UserDetailLoader />}
        >
            {({ user, senderIds, orders }) => (
                <div className="flex h-full flex-wrap lg:flex-nowrap">
                    <aside className="min-h-full w-1/4 overflow-y-scroll border-r border-gray-200">
                        <UserBasicDetails user={user} />
                    </aside>

                    <section className="min-h-full w-3/4 space-y-8 overflow-y-scroll p-5">
                        <UserStatistics
                            user={user}
                            senderIds={senderIds.length}
                        />
                        <PurchaseHistory orders={orders} />
                    </section>
                </div>
            )}
        </InsureData>
    );
};

export default UserDetails;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
