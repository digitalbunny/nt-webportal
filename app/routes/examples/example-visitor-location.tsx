// example-visitor-locations-complete.tsx
import VisitorLocations from "~/components/visitors-location";
import VisitorLocationsMapEnhanced from "~/components/world-map";

const ExampleVisitorLocationsComplete = () => {
    // Single data source for both list and map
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
            {/* List view */}
            <VisitorLocations data={visitorData} />

            {/* Map view - same data, countries will be green */}
            <VisitorLocationsMapEnhanced data={visitorData} height="h-96" />
        </div>
    );
};

export default ExampleVisitorLocationsComplete;
