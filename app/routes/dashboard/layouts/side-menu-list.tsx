import {
    AiChatIcon,
    MessageIcon2,
    MicIcon,
    TablerMessageChatbotIcon,
    WhatsappBusinessIcon,
} from "~/components/icons";
import type { Menu } from "~/routes/dashboard/layouts/menu/common";

export const menu: Menu[] = [
    {
        icon: <MessageIcon2 className="size-5" />,
        link: "/dashboard/bulk-sms",
        pattern: new RegExp("^/dashboard/bulk-sms*"),
    },
    {
        icon: <AiChatIcon className="size-5" />,
        link: "/dashboard/ai-chatbot",
        pattern: new RegExp("^/dashboard/ai-chatbot*"),
    },
    {
        icon: <MicIcon className="size-5" />,
        link: "/dashboard/call-center",
        pattern: new RegExp("^/dashboard/call-center*"),
    },
    {
        icon: <WhatsappBusinessIcon className="size-5" />,
        link: "/dashboard/whatsapp-business",
        pattern: new RegExp("^/dashboard/whatsapp-business*"),
    },
    {
        icon: <TablerMessageChatbotIcon className="size-5" />,
        link: "/dashboard/chatbot",
        pattern: new RegExp("^/dashboard/chatbot*"),
    },
];
