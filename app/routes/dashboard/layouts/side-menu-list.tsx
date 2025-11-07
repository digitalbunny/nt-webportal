import {
    AiChatIcon,
    GoogleDocIcon,
    TablerMessageChatbotIcon,
    WhatsappBusinessIcon,
} from "~/components/icons";
import { BulkSmsIcon, CRMIcon } from "~/routes/dashboard/layouts/icons";
import type { Menu } from "~/routes/dashboard/layouts/menu/common";

export const menu: Menu[] = [
    {
        icon: <BulkSmsIcon className="size-6" />,
        link: "/dashboard/bulk-sms",
        pattern: new RegExp("^/dashboard/bulk-sms*"),
    },
    {
        icon: <AiChatIcon className="size-6" />,
        link: "/dashboard/ai-chatbot",
        pattern: new RegExp("^/dashboard/ai-chatbot*"),
    },
    {
        icon: <GoogleDocIcon className="size-6" />,
        link: "/dashboard/forms",
        pattern: new RegExp("^/dashboard/forms*"),
    },
    {
        icon: <CRMIcon className="size-6" />,
        link: "/dashboard/call-center",
        pattern: new RegExp("^/dashboard/call-center*"),
    },
    {
        icon: <WhatsappBusinessIcon className="size-6" />,
        link: "/dashboard/whatsapp-business",
        pattern: new RegExp("^/dashboard/whatsapp-business*"),
    },
    {
        icon: <TablerMessageChatbotIcon className="size-6" />,
        link: "/dashboard/chatbot",
        pattern: new RegExp("^/dashboard/chatbot*"),
    },
];
