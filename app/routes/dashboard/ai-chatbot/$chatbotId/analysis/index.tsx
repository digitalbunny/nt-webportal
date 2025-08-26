import VisitorLocations from "~/components/visitors-location";
import VisitorLocationsMap from "~/components/world-map";

import StatisticsCard from "~/components/cards/statistics-card";

import { BarChart, LineChart } from "~/components/charts";

import {
    AiChatIcon,
    MessageDoneIcon,
    MessageIcon2,
    UserCheckIcon,
} from "~/components/icons";
import LinkButton from "~/components/buttons/link-button";

const Analysis = () => {
    const visitorData = [
        { country: "Kenya", percentage: 25 },
        { country: "Somalia", percentage: 15 },
        { country: "Uganda", percentage: 7 },
        { country: "United Kingdom", percentage: 4 },
        { country: "Norway", percentage: 2 },
        { country: "Tunisia", percentage: 1 },
        { country: "Gabon", percentage: 0.7 },
        { country: "South Africa", percentage: 0.2 },
    ];

    const aiResolutionData = {
        dataset: [
            {
                data: [0, 20, 40, 55, 60, 58, 40],
                fill: true,
                lineColor: { color: "#4ade80" },
                lineGradientColor: {
                    start: { color: "#4ade80", opacity: 0.0 },
                    stop: { color: "#4ade80", opacity: 0.2 },
                },
                point: {
                    pointBackground: { color: "#4ade80" },
                    pointBorder: { color: "#4ade80" },
                    pointHoverBackground: { color: "transparent" },
                    pointHoverBorder: { color: "transparent" },
                    pointHoverBorderWidth: 0,
                    style: false as const,
                },
                smoothCorner: true,
            },
        ],
        labels: ["Jun 11", "Jun 12", "Jun 13", "Jun 14", "June 15", "Jun 16"],
    };

    const conversationsData = {
        datasets: [
            {
                barColor: { color: "#4ade80" },
                borderRadius: 4,
                data: [2, 3, 2, 4, 3, 5, 3, 6, 5, 3, 4],
                label: "Conversations",
            },
        ],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
    };

    return (
        <div className="min-h-screen overflow-y-auto bg-gray-50">
            <header className="sticky top-0 z-10 border-b border-gray-300 bg-white px-6 py-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-semibold">Dashboard</h1>
                    <LinkButton
                        className="flex items-center gap-2 rounded-full border-none bg-green-500 px-6 py-2 text-sm font-medium text-white hover:bg-green-600"
                        intent="secondary"
                        href=""
                    >
                        Test Chatbot
                    </LinkButton>
                </div>
            </header>

            <main className="overflow-y-auto bg-white p-6">
                <div className="space-y-6 pb-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        <StatisticsCard
                            title="Total Conversations"
                            value="1,204"
                            icon={
                                <MessageDoneIcon className="size-5 text-gray-500" />
                            }
                        >
                            <p className="text-xs text-green-600">
                                +16% from last month
                            </p>
                        </StatisticsCard>

                        <StatisticsCard
                            title="Total Queries"
                            value="3,896"
                            icon={
                                <AiChatIcon className="size-5 text-gray-500" />
                            }
                        >
                            <p className="text-xs text-green-600">
                                +0.8% compared to 7 days
                            </p>
                        </StatisticsCard>

                        <StatisticsCard
                            title="Unique Visitors"
                            value="988"
                            icon={
                                <MessageIcon2 className="size-5 text-gray-500" />
                            }
                        >
                            <p className="text-xs text-green-600">
                                +1.9% change vs last 7 days
                            </p>
                        </StatisticsCard>

                        <StatisticsCard
                            title="Channel Usage"
                            value="1,204"
                            icon={
                                <UserCheckIcon className="size-5 text-gray-500" />
                            }
                        >
                            <p className="text-xs text-green-600">
                                +0.4% change vs last 7 days
                            </p>
                        </StatisticsCard>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        <VisitorLocations data={visitorData} />
                        <div className="lg:col-span-2">
                            <VisitorLocationsMap
                                data={visitorData}
                                height="h-[500px]"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        <div className="rounded-lg bg-white p-6 shadow-sm">
                            <div className="mb-4 flex items-center justify-between">
                                <h2 className="text-lg font-semibold">
                                    AI Resolution Rate
                                </h2>
                                <select
                                    className="rounded-md border-gray-300 text-sm"
                                    aria-label="Select time period"
                                >
                                    <option>This Month</option>
                                </select>
                            </div>
                            <div className="h-48">
                                <LineChart
                                    {...aiResolutionData}
                                    xAxes={{
                                        drawBorder: false,
                                        showGridLines: false,
                                    }}
                                    yAxes={{
                                        drawBorder: false,
                                        show: true,
                                    }}
                                />
                            </div>
                        </div>

                        <div className="rounded-lg bg-white p-6 shadow-sm">
                            <div className="mb-4 flex items-center justify-between">
                                <h2 className="text-lg font-semibold">
                                    Number of Conversations
                                </h2>
                                <select
                                    className="rounded-md border-gray-300 text-sm"
                                    aria-label="Select time period"
                                >
                                    <option>This Month</option>
                                </select>
                            </div>
                            <div className="h-48">
                                <BarChart
                                    {...conversationsData}
                                    xAxes={{
                                        drawBorder: false,
                                        showGridLines: false,
                                    }}
                                    yAxes={{ show: true }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Analysis;
