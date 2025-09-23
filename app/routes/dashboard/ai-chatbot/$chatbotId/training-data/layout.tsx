import { DocumentTextIcon, LinkIcon } from "@heroicons/react/24/outline";
import { Outlet, useParams } from "react-router";
import Tabs, { type TabProps } from "~/components/tabs/link-tabs";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import PageHeader from "~/components/page-header";
import { QuestionIcon } from "~/components/icons";

const tabs = (chatbotId: string): TabProps[] => [
    {
        icon: <LinkIcon className="h-4.5 w-4.5" />,
        name: "Links",
        pattern: new RegExp(
            "^/dashboard/ai-chatbot/[^/]+/training-data/links*"
        ),
        url: `/dashboard/ai-chatbot/${chatbotId}/training-data/links`,
    },
    {
        icon: <DocumentTextIcon className="size-4.5" />,
        name: "Documents",
        pattern: new RegExp(
            "^/dashboard/ai-chatbot/[^/]+/training-data/documents*"
        ),
        url: `/dashboard/ai-chatbot/${chatbotId}/training-data/documents`,
    },
    // {
    //     icon: <TextIcon className="h-4.5 w-4.5" />,
    //     name: "Texts",
    //     pattern: new RegExp(
    //         "^/dashboard/ai-chatbot/[^/]+/training-data/texts*"
    //     ),
    //     url: `/dashboard/ai-chatbot/${chatbotId}/training-data/texts`,
    // },
    {
        icon: <QuestionIcon className="h-4.5 w-4.5" />,
        name: "FAQs",
        pattern: new RegExp("^/dashboard/ai-chatbot/[^/]+/training-data/faqs*"),
        url: `/dashboard/ai-chatbot/${chatbotId}/training-data/faqs`,
    },
];

const TrainingDataLayout = () => {
    const { chatbotId } = useParams();
    return (
        <div className="space-y-4">
            <div className={"px-4 pt-8"}>
                <PageHeader title={"Training Data"} description={""} />
            </div>
            <Tabs tabs={tabs(chatbotId!)} className="w-full" />
            <div className="space-y-8 overflow-y-scroll px-8">
                <Outlet />
            </div>
        </div>
    );
};

export default TrainingDataLayout;
export const ErrorBoundary = () => <GeneralErrorBoundary />;
