import GraphsSection from "~/routes/dashboard/ai-chatbot/$chatbotId/analysis/graphs-section";
import HighlightsSection from "~/routes/dashboard/ai-chatbot/$chatbotId/analysis/highlights-section";
import MapSection from "~/routes/dashboard/ai-chatbot/$chatbotId/analysis/map-section";

const Analysis = () => {
    return (
        <div className="flex h-full flex-col space-y-6 overflow-hidden overflow-y-auto bg-white p-6">
            <HighlightsSection />
            <MapSection />
            <GraphsSection />
        </div>
    );
};

export default Analysis;
