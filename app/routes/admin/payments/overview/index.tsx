import {
    MessageIcon,
    MoneyBagIcon,
    StackedCoinsIcon,
} from "~/components/icons";
import Card from "~/components/card";
import PageHeader from "~/components/page-header";
import StatisticsCard from "~/components/cards/statistics-card";

const PaymentOverview = () => {
    const overviewInfo = [
        {
            description: "All time transaction made",
            icon: <StackedCoinsIcon className="size-5 text-gray-500" />,
            title: "Total Purchases Count",
            value: 350,
        },
        {
            description: "+12 more last year",
            icon: <MoneyBagIcon className="size-5 text-gray-500" />,
            title: "Total Revenue (TZS)",
            value: "12,860,000",
        },
        {
            description: "+1.2% increases",
            icon: <MessageIcon className="size-5 text-gray-500" />,
            title: "Average Order Value (TZS)",
            value: "212,000",
        },
        {
            description: "+2.8% total",
            icon: <MessageIcon className="size-5 text-gray-500" />,
            title: "Pending Payments",
            value: 23,
        },
    ];

    const otherDetails: Array<{ label: string; value: string }> = [
        {
            label: "Alice Mwende",
            value: `2,120,000`,
        },
        {
            label: "Bob Chacha",
            value: `3,420,000`,
        },
        {
            label: "Jumanne Hamisi",
            value: `1,542,300`,
        },
    ];

    return (
        <div className="space-y-8">
            <PageHeader
                title={"Purchases Overview"}
                description={
                    "Track credit purchases, usage history and billing trends"
                }
            />

            <section className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {overviewInfo.map((el, index) => (
                    <StatisticsCard
                        title={el.title}
                        value={el.value}
                        icon={el.icon}
                        key={index}
                        className="min-h-40"
                    >
                        <p className="text-secondary-600 text-xs">
                            {el.description}
                        </p>
                    </StatisticsCard>
                ))}
            </section>

            <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                <Card className="rounded-lg border-gray-200 py-0">
                    <h4 className="px-6 py-3 font-medium">
                        Top 3 Purchasing Users
                    </h4>

                    <div className="divide-y divide-gray-200">
                        <div className="grid grid-cols-2 gap-4 bg-gray-100 px-6 py-2 text-xs font-medium text-gray-600">
                            <span>User</span>
                            <span>Amount Spent (TZS)</span>
                        </div>

                        {otherDetails.map((item, index) => (
                            <div
                                className="grid grid-cols-2 gap-4 px-6 py-3 text-xs"
                                key={index}
                            >
                                <span className="font-medium text-gray-600">
                                    {item.label}
                                </span>
                                <span className="text-gray-500">
                                    {item.value}
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="px-5 py-3">
                    <h4 className="font-medium">Revenue by Payment Method</h4>
                </Card>
            </section>
        </div>
    );
};

export default PaymentOverview;
