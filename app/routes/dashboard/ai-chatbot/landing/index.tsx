import FeatureCard, {
    type FeatureCardProps,
} from "~/routes/dashboard/ai-chatbot/landing/feature-card";
import HeroSection from "~/routes/dashboard/ai-chatbot/landing/hero-section";
import Navbar from "~/routes/dashboard/ai-chatbot/layouts/navbar";
import { useAppContext } from "~/providers/app-provider";

const featureList: FeatureCardProps[] = [
    {
        content:
            "Qualify leads instantly, and trigger automated follow-up actions — all within the same chat.",
        posterImageUrl: "/images/blog-card.jpg",
        title: "Qualify Leads Seamlessly with Notify Africa on WhatsApp.",
    },
    {
        content:
            "Simplify customer choices with List Messages by creating menus inside WhatsApp for instant answers.",
        posterImageUrl: "/images/blog-card-2.jpg",
        title: "Increase engagement with List Messages",
    },
    {
        content:
            "Customers can reply instantly by tapping predefined options making interactions faster and engaging.",
        posterImageUrl: "/images/blog-card-3.jpg",
        title: "Speed up response time with WhatsApp Buttons",
    },
];

const LandingPage = () => {
    const { authUser } = useAppContext();

    return (
        <div className={"flex h-full w-full flex-col overflow-y-scroll"}>
            {authUser && <Navbar user={authUser} />}
            <HeroSection />
            <div className={"grid grid-cols-3 gap-6 bg-[#EFF5F6] p-12"}>
                {featureList.map((feature, index) => (
                    <FeatureCard key={index} {...feature} />
                ))}
            </div>
        </div>
    );
};

export default LandingPage;
