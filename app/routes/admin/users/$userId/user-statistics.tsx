import {
    ChevronRightIcon,
    MessageDoneIcon,
    MessageIcon,
    MoneyBagIcon,
} from "~/components/icons";
import Card from "~/components/card";
import { Link } from "react-router";
import StatisticsCard from "~/components/cards/statistics-card";
import type { UserType } from "~/api/auth/schemas";

type OverviewProps = {
    user: UserType;
    senderIds: number;
};

const UserStatistics = ({ user, senderIds }: OverviewProps) => {
    const overviewInfo = [
        {
            description: "Remaining messages available",
            icon: <MessageIcon className="size-5 text-gray-500" />,
            title: "Message Balance",
            value: `${user.balance.toLocaleString()}`,
        },
        {
            description: "Average spend per this month",
            icon: <MoneyBagIcon className="size-5 text-gray-500" />,
            title: "Total Spent",
            value: `${128}`,
        },
        {
            description: "Total volume sent since signup",
            icon: <MessageDoneIcon className="size-5 text-gray-500" />,
            title: "Total Consumed SMS",
            value: `${67}`,
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {overviewInfo.map((el, index) => (
                <StatisticsCard
                    title={el.title}
                    value={el.value}
                    icon={el.icon}
                    key={index}
                    className="min-h-40"
                >
                    <p className="text-secondary-600 text-[10px]">
                        {el.description}
                    </p>
                </StatisticsCard>
            ))}

            <Card className="bg-primary-900 flex w-full flex-col justify-between space-y-8 p-4 text-white">
                <div className="space-y-2">
                    <p className="text-xs text-gray-300">Sender ID`s</p>
                    <p className="text-lg font-medium">{senderIds}</p>
                </div>

                <div>
                    <Link
                        to="/admin/sender-ids"
                        className="flex items-center gap-2 bg-transparent text-xs hover:underline"
                    >
                        <span>Manage Sender ID`s</span>
                        <ChevronRightIcon className="size-4" />
                    </Link>
                </div>
            </Card>
        </div>
    );
};

export default UserStatistics;
