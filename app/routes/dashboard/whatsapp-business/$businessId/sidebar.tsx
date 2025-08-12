import {
    ArrowLeftIcon,
    InvoiceIcon,
    MegaphoneIcon,
    MessageIcon,
    PlusIcon,
} from "~/components/icons";
import { useNavigate, useParams } from "react-router";
import IconButton from "~/components/buttons/icon-button";
import InsureData from "~/components/insure-data";
import LinkButton from "~/components/buttons/link-button";
import type { Menu } from "~/routes/dashboard/bulk-sms/layouts/menu/common";
import MenuBlock from "~/routes/dashboard/ai-chatbot/$chatbotId/layouts/menu/menu-block";
import NavMenu from "~/routes/dashboard/ai-chatbot/$chatbotId/layouts/menu/nav-menu";
import { SkeletonLoader } from "~/components/loaders";
import { useGetBusinessDetails } from "~/routes/dashboard/whatsapp-business/$businessId/resources";

const WhatsappBusinessSidebar = () => {
    const { businessId } = useParams();
    const navigate = useNavigate();
    const { businessDetails, isLoadingBusinessDetails } =
        useGetBusinessDetails();

    const handleNavigateBack = () => {
        navigate("/dashboard/ai-chatbot");
    };

    return (
        <aside className="flex h-screen flex-col justify-between overflow-y-scroll md:w-1/5 xl:w-64">
            <div className="">
                <section className={"flex items-center gap-2 px-6 py-5"}>
                    <IconButton
                        icon={<ArrowLeftIcon />}
                        onClick={handleNavigateBack}
                    />
                    <InsureData
                        data={businessDetails?.data}
                        loading={isLoadingBusinessDetails}
                        loadingElement={
                            <SkeletonLoader className={"h-6 w-32"} />
                        }
                    >
                        {(business) => (
                            <h1 className={"text-xl font-semibold"}>
                                {business.name}
                            </h1>
                        )}
                    </InsureData>
                </section>
                <section className="mb-12 px-6">
                    <LinkButton
                        href="/dashboard/ai-chatbot/new"
                        intent={"ghost"}
                        className="text-md w-full bg-transparent py-2 hover:bg-transparent"
                        leftIcon={<PlusIcon className="size-5" />}
                    >
                        Create New
                    </LinkButton>
                </section>
                <section className="space-y-8">
                    <MenuBlock>
                        <div className="space-y-2 pl-6">
                            {wBusinessMenu(String(businessId)).map(
                                (menu, index) => (
                                    <NavMenu
                                        {...menu}
                                        key={index}
                                        intent={"primary"}
                                    />
                                )
                            )}
                        </div>
                    </MenuBlock>
                </section>
            </div>
        </aside>
    );
};

export default WhatsappBusinessSidebar;

export const wBusinessMenu = (businessId: string): Menu[] => [
    {
        icon: <MessageIcon className="size-5" />,
        link: `/dashboard/whatsapp-business/${businessId}/conversations`,
        name: "Conversations",
        pattern: new RegExp(
            "^/dashboard/whatsapp-business/[^/]+/conversations*"
        ),
    },
    {
        icon: <MegaphoneIcon className="size-5" />,
        link: `/dashboard/whatsapp-business/${businessId}/campaigns`,
        name: "Campaigns",
        pattern: new RegExp("^/dashboard/whatsapp-business/[^/]+/campaigns*"),
    },
    {
        icon: <InvoiceIcon className="size-5" />,
        link: `/dashboard/whatsapp-business/${businessId}/templates`,
        name: "Templates",
        pattern: new RegExp("^/dashboard/whatsapp-business/[^/]+/templates*"),
    },
];
