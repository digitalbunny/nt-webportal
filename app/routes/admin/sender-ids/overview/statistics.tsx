import { KeyIcon } from "~/components/icons";
import StatisticsCard from "~/components/cards/statistics-card";
import { useGetSenderIdStats } from "~/routes/admin/sender-ids/overview/resources";

const SenderIdOverviewStatistics = () => {
    const { senderIdStats } = useGetSenderIdStats();

    const overviewInfo = [
        {
            //description: "",
            icon: <KeyIcon className="size-5 text-gray-500" />,
            title: "Total Sender IDs",
            value: senderIdStats?.data.totalSenderIds ?? 0,
        },
        {
            //description: "",
            icon: <KeyIcon className="size-5 text-gray-500" />,
            title: "Total Sender ID Requests",
            value: senderIdStats?.data.pendingSenderIds ?? 0,
        },
        {
            // description: "",
            icon: <KeyIcon className="size-5 text-gray-500" />,
            title: "Total Approved Sender IDs",
            value: senderIdStats?.data.approvedSenderIds ?? 0,
        },
        {
            //description: "",
            icon: <KeyIcon className="size-5 text-gray-500" />,
            title: "Total Rejected Sender IDs",
            value: senderIdStats?.data.rejectedSenderIds ?? 0,
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {overviewInfo.map((el, index) => (
                <StatisticsCard
                    title={el.title}
                    value={el.value}
                    icon={el.icon}
                    key={index}
                    className="max-h-40"
                >
                    {/*<p className="text-xs">{el.description}</p>*/}
                </StatisticsCard>
            ))}
        </div>
    );
};

export default SenderIdOverviewStatistics;
