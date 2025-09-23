import VisitorLocations from "~/routes/dashboard/ai-chatbot/$chatbotId/analysis/visitors-location";
import VisitorLocationsMap from "~/routes/dashboard/ai-chatbot/$chatbotId/analysis/world-map";

const ExampleVisitorLocations = () => {
    const visitorData = [
        { country: "United Republic of Tanzania", percentage: 45 },
        { country: "Kenya", percentage: 25 },
        { country: "South Africa", percentage: 15 },
        { country: "Uganda", percentage: 7 },
        { country: "UK", percentage: 4 },
        { country: "Norway", percentage: 2 },
        { country: "Morocco", percentage: 1 },
        { country: "Botswana", percentage: 0.7 },
        { country: "DRC Congo", percentage: 0.2 },
        { country: "Australia", percentage: 0.1 },
    ];

    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <VisitorLocations data={visitorData} />
            <VisitorLocationsMap data={visitorData} height="h-150" />
        </div>
    );
};

export default ExampleVisitorLocations;
