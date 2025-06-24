import { KeyIcon } from "~/components/icons";
import StatisticsCard from "~/components/cards/statistics-card";

const SenderIdOverviewStatistics = () => {
    const overviewInfo = [
        {
            description: "All approved and system provided sender ids",
            icon: <KeyIcon className="size-5 text-gray-500" />,
            title: "Total Sender IDs",
            value: `12,0450`,
        },
        {
            description: "43.50 messages send from last months",
            icon: <KeyIcon className="size-5 text-gray-500" />,
            title: "Most User Sender ID",
            value: `Notify Alert`,
        },
        {
            description: "User requests awaiting approval",
            icon: <KeyIcon className="size-5 text-gray-500" />,
            title: "Sender ID requests",
            value: `67`,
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
                    <p className="text-xs">{el.description}</p>
                </StatisticsCard>
            ))}
        </div>
    );
};

export default SenderIdOverviewStatistics;
