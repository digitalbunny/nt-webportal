import {
    ChevronRightIcon,
    ContactIcon,
    MessageDoneIcon,
    StackedCoinsIcon,
} from "~/components/icons";
import Card from "~/components/card";
import HomeLoadingElement from "~/routes/dashboard/bulk-sms/home/loading-element";
import InsureData from "~/components/insure-data";
import LinkButton from "~/components/buttons/link-button";
import StatisticsCard from "~/components/cards/statistics-card";
import { useGetBalance } from "~/routes/dashboard/bulk-sms/campaigns/resources/balances";

const Home = () => {
    const { balance, isLoading } = useGetBalance();

    const overviewInfo = [
        {
            description: "Remaining messages",
            icon: <StackedCoinsIcon className="size-5 text-gray-500" />,
            title: "Message Balance",
            value: `${balance?.data.balance.toLocaleString()}`,
        },
        {
            description: "Total messages sent",
            icon: <MessageDoneIcon className="size-5 text-gray-500" />,
            title: "Sent Messages",
            value: `${balance?.data.total_sms.toLocaleString()}`,
        },
        {
            description: "Total contacts",
            icon: <ContactIcon className="size-5 text-gray-500" />,
            title: "Contact Count",
            value: `${balance?.data.contacts.toLocaleString()}`,
        },
    ];

    return (
        <InsureData
            data={balance?.data}
            loading={isLoading}
            loadingElement={<HomeLoadingElement />}
        >
            <section className="flex flex-wrap gap-5 xl:flex-nowrap">
                <div className="grow space-y-5">
                    <h5 className="text-primary-900 font-medium">Overview</h5>
                    <div className="flex flex-wrap gap-5 lg:flex-nowrap">
                        {overviewInfo.map((el, index) => (
                            <StatisticsCard
                                title={el.title}
                                value={el.value}
                                icon={el.icon}
                                key={index}
                                className="min-h-40 w-full md:w-1/3"
                            >
                                <p className="text-xs">{el.description}</p>
                            </StatisticsCard>
                        ))}
                    </div>
                </div>
                <Card className="bg-primary-900 flex w-full flex-col justify-between space-y-8 p-4 text-white xl:col-span-2 xl:w-1/4">
                    <div className="space-y-2">
                        <p className="text-xs text-gray-300">Sender ID`s</p>
                        <p className="text-lg font-medium">
                            {balance?.data.sender_ids ?? 0}
                        </p>
                    </div>

                    <div>
                        <LinkButton
                            href="/dashboard/bulk-sms/sender-ids/"
                            intent="ghost"
                            rightIcon={<ChevronRightIcon className="size-4" />}
                        >
                            Manage Sender ID`s
                        </LinkButton>
                    </div>
                </Card>
            </section>
        </InsureData>
    );
};

export default Home;
