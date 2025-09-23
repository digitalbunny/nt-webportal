import VisitorLocations from "~/routes/dashboard/ai-chatbot/$chatbotId/analysis/visitors-location";
import VisitorLocationsMap from "~/routes/dashboard/ai-chatbot/$chatbotId/analysis/world-map";

const MapSection = () => {
    const visitorData = [
        { country: "Tanzania", percentage: 45 },
        { country: "Kenya", percentage: 25 },
        { country: "Somalia", percentage: 15 },
        { country: "Uganda", percentage: 7 },
        { country: "United Kingdom", percentage: 4 },
        { country: "Norway", percentage: 2 },
        { country: "Tunisia", percentage: 1 },
        { country: "Gabon", percentage: 0.7 },
        { country: "South Africa", percentage: 0.2 },
    ];

    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <VisitorLocations data={visitorData} />
            <div className="h-full lg:col-span-2">
                <VisitorLocationsMap data={visitorData} height="h-full" />
            </div>
        </div>
    );
};

export default MapSection;
