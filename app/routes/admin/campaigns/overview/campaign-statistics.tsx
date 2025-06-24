import {
    HourglassBottomIcon,
    MoneyBagIcon,
    StackedCoinsIcon,
} from "~/components/icons";
import StatisticsCard from "~/components/cards/statistics-card";

const CampaignStatistics = () => {
    const overviewInfo = [
        {
            description: "+10.8% vs last months",
            icon: <StackedCoinsIcon className="size-5 text-gray-500" />,
            title: "Total messages sent",
            value: `12,0450`,
        },
        {
            description: "+10.8% vs last months",
            icon: <MoneyBagIcon className="size-5 text-gray-500" />,
            title: "Total Campaigns",
            value: `128`,
        },
        {
            description: "Help track commmunication scale",
            icon: <HourglassBottomIcon className="size-5 text-gray-500" />,
            title: "Avg. Message/Campaign",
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
                    <p className="text-secondary-600 text-xs">
                        {el.description}
                    </p>
                </StatisticsCard>
            ))}
        </div>
    );
};

export default CampaignStatistics;
