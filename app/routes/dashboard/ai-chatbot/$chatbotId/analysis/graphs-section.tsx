import { BarChart, LineChart } from "~/components/charts";

const GraphsSection = () => {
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
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-lg border border-gray-100 bg-white p-6">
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

            <div className="rounded-lg border border-gray-100 bg-white p-6">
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
    );
};

export default GraphsSection;
