import Card from "~/components/card";
import { useEffect } from "react";
import { useGetChatbotAggregates } from "~/routes/dashboard/ai-chatbot/$chatbotId/analysis/resources";

const HighlightsSection = () => {
    const { conversationList } = useGetChatbotAggregates();
    const list = [
        {
            subtitle: "+16% from last month",
            title: "Total Conversations",
            value: "1,204",
        },
        {
            subtitle: "+0.8% compared to 7 days",
            title: "Total Queries",
            value: "3,896",
        },
        {
            subtitle: "+1.9% change vs last 7 days",
            title: "Unique Visitors",
            value: "988",
        },
        {
            subtitle: "+0.4% change vs last 7 days",
            title: "Channel Usage",
            value: "1,204",
        },
    ];

    useEffect(() => {
        console.log(conversationList);
    }, [conversationList]);

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {list.map(({ subtitle, title, value }, index) => (
                <Card key={index} className={"space-y-4 p-4"}>
                    <p className={"text-xs font-bold"}>{title}</p>
                    <div className={"space-y-1"}>
                        <p className={"text-xl font-medium"}>{value}</p>
                        <p className="text-[10px] font-medium text-green-600">
                            {subtitle}
                        </p>
                    </div>
                </Card>
            ))}
        </div>
    );
};

export default HighlightsSection;
