import { Accordion } from "~/components/accordion";
import ActionsSection from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/customer-details/actions-section";
import CustomerDetails from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/customer-details/customer-details";
import OptionsSection from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/customer-details/options-section";
import SessionDetails from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/customer-details/session-details";

const CustomerConversationDetails = () => {
    return (
        <div
            className={
                "flex h-[100vh] flex-col gap-4 overflow-y-scroll border-l border-gray-200 pb-24"
            }
        >
            <div className={"sticky top-0 border-b border-gray-200 bg-white"}>
                <h1 className={"flex-shrink-0 px-4 py-4 text-lg font-medium"}>
                    Details
                </h1>
            </div>
            <CustomerDetails />
            <Accordion type="multiple" className="h-full space-y-1">
                <ActionsSection />
                <SessionDetails />
                <OptionsSection />
            </Accordion>
        </div>
    );
};

export default CustomerConversationDetails;
