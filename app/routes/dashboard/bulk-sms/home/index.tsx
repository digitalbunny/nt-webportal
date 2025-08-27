import { ContactIcon, KeyIcon, MegaphoneIcon } from "~/components/icons";
import { Link, Outlet } from "react-router";
import ActionCard from "~/components/cards/action-card";
import Card from "~/components/card";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import LinkButton from "~/components/buttons/link-button";
import Overview from "~/routes/dashboard/bulk-sms/home/overview";

const DashboardHome = () => {
    const quickActions = [
        {
            description: "View and import contacts",
            href: "/dashboard/bulk-sms/contacts/all/import",
            icon: <ContactIcon className="text-secondary-600 size-10" />,
            label: "Import here",
            title: "Import Contacts",
        },
        {
            description: "View and request sender ID",
            href: "/dashboard/bulk-sms/sender-ids/new",
            icon: <KeyIcon className="text-secondary-600 size-10" />,
            label: "Apply Here",
            title: "Request Sender ID",
        },
        {
            description: "Send your message in groups",
            href: "/dashboard/bulk-sms/campaigns/new",
            icon: <MegaphoneIcon className="text-secondary-600 size-10" />,
            label: "Send Now",
            title: "Create Campaign",
        },
    ];

    return (
        <>
            <Outlet />
            <div className="space-y-8 p-8">
                <Card className="bg-secondary-200 relative space-y-5 overflow-hidden rounded-2xl border-none p-8">
                    <div className="w-3/5 space-y-1">
                        <img
                            src="/images/compound-circles.png"
                            alt="circles"
                            className="absolute inset-y-0 right-0 h-full w-auto"
                        />
                        <h1 className="text-primary-900 text-xl font-semibold">
                            Welcome to Notify Africa
                        </h1>
                        <p className="text-sm">
                            We`re excited to have you! Start your first campaign
                            today and boost engagement &nbsp; 🚀
                        </p>
                    </div>
                    <LinkButton
                        href="/dashboard/bulk-sms/campaigns/new"
                        intent="primary"
                        leftIcon={<MegaphoneIcon className="size-4" />}
                    >
                        Create Campaign Now
                    </LinkButton>
                </Card>

                <Overview />

                <section className="space-y-4">
                    <h5 className="text-primary-900 font-medium">
                        Quick Actions
                    </h5>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
                        {quickActions.map((el, index) => (
                            <Link
                                to={el.href}
                                key={index}
                                className="block transition-transform hover:scale-[1.02] hover:no-underline"
                            >
                                <ActionCard
                                    title={el.title}
                                    description={el.description}
                                    icon={el.icon}
                                    className="h-full cursor-pointer transition-shadow hover:shadow-lg"
                                >
                                    <span className="font-medium text-gray-500 hover:text-gray-700">
                                        {el.label}
                                    </span>
                                </ActionCard>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </>
    );
};

export default DashboardHome;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
