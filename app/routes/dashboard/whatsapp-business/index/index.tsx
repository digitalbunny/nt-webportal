import BusinessCard, {
    BusinessCardLoading,
} from "~/routes/dashboard/whatsapp-business/index/business-card";
import { AddIcon } from "~/components/icons";
import Card from "~/components/card";
import InsureData from "~/components/insure-data";
import { Link } from "react-router";
import PageHeader from "~/components/page-header";
import { useGetBusinessList } from "~/routes/dashboard/whatsapp-business/resources";

const WhatsappBusinessPage = () => {
    const { businessList, isLoadingBusinesses } = useGetBusinessList();

    return (
        <div className="flex h-full flex-col space-y-4 p-8">
            <PageHeader
                title={"Whatsapp Business"}
                description={
                    "Manage your Whatsapp Business here in Notify Portal!"
                }
            />
            <InsureData
                data={businessList?.data}
                loading={isLoadingBusinesses}
                loadingElement={<BusinessCardLoading />}
            >
                {(businesses) => (
                    <div className={"grid grid-cols-4 gap-8"}>
                        <Link to={"new"} className={"block"}>
                            <Card className="hover:shadow-secondary-400/50 hover:border-secondary-500 relative flex h-full transform flex-col items-center justify-around space-y-4 rounded-lg p-4 transition-all duration-300 ease-in-out hover:scale-[1] hover:shadow-md">
                                <AddIcon />
                                <h1 className="text-sm font-light">
                                    Create New Whatsapp Business
                                </h1>
                            </Card>
                        </Link>
                        {businesses.map((business) => (
                            <BusinessCard key={business.id} {...business} />
                        ))}
                    </div>
                )}
            </InsureData>
        </div>
    );
};

export default WhatsappBusinessPage;
