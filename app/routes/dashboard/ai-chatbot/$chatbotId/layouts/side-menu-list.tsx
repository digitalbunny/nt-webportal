import {
    //AnalysisIcon,
    IntegrationIcon,
    MessageIcon,
    PreviewIcon,
    StylingIcon,
    TrainingDataIcon,
} from "~/components/icons";
import type { Menu } from "~/routes/dashboard/bulk-sms/layouts/menu/common";

export const aiMenu = (chatbotId: string): Menu[] => [
    {
        icon: <MessageIcon className="size-5" />,
        link: `/dashboard/ai-chatbot/${chatbotId}/conversations`,
        name: "Conversations",
        pattern: new RegExp("^/dashboard/ai-chatbot/[^/]+/conversations*"),
    },
    // {
    //     icon: <AnalysisIcon className="size-5" />,
    //     link: `/dashboard/ai-chatbot/${chatbotId}/analysis`,
    //     name: "Analysis",
    //     pattern: new RegExp("^/dashboard/ai-chatbot/[^/]+/analysis*"),
    // },
    {
        icon: <PreviewIcon className="size-5" />,
        link: `/dashboard/ai-chatbot/${chatbotId}/preview`,
        name: "Preview",
        pattern: new RegExp("^/dashboard/ai-chatbot/[^/]+/preview*"),
    },
];

export const settingsMenu = (chatbotId: string): Menu[] => [
    {
        icon: <TrainingDataIcon className="size-5" />,
        link: `/dashboard/ai-chatbot/${chatbotId}/training-data`,
        name: "Training Data",
        pattern: new RegExp("^/dashboard/ai-chatbot/[^/]+/training-data*"),
    },
    {
        icon: <StylingIcon className="size-4" />,
        link: `/dashboard/ai-chatbot/${chatbotId}/styling`,
        name: "Styling",
        pattern: new RegExp("^/dashboard/ai-chatbot/[^/]+/styling*"),
    },
    {
        icon: <IntegrationIcon className="size-5" />,
        link: `/dashboard/ai-chatbot/${chatbotId}/integrations`,
        name: "Integrations",
        pattern: new RegExp("^/dashboard/ai-chatbot/[^/]+/integrations*"),
    },
];
