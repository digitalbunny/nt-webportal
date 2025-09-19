import BasicButton from "~/components/buttons/basic-button";
import LinkButton from "~/components/buttons/link-button";

const HeroSection = () => {
    return (
        <div
            className={
                "via-secondary-100/50 h-106 w-full shrink-0 overflow-hidden rounded-t-2xl border-t border-[#E9EDE6] bg-radial from-white from-50% to-white"
            }
        >
            <div
                className={
                    "items-between h-full w-full px-12 backdrop-blur-2xl"
                }
            >
                <div className={"flex flex-1 flex-col items-start gap-4"}>
                    <div className={"center gap-2"}>
                        <img
                            src={"/images/3d-star.png"}
                            alt={"3d-star-icon"}
                            className={"size-5"}
                        />
                        <h1 className={"text-sm"}>Ai Chatbot</h1>
                    </div>
                    <h2 className={"w-[60%] text-[40px] font-bold"}>
                        Build, Automate & Scale Your Business with AI chatbot
                    </h2>
                    <div className={"center justify-start gap-4"}>
                        <LinkButton
                            href={"/dashboard/ai-chatbot/new"}
                            intent={"primary"}
                        >
                            Create Chatbot
                        </LinkButton>
                        <BasicButton
                            intent={"ghost"}
                            className={"border-black bg-transparent px-6"}
                        >
                            Book Demo
                        </BasicButton>
                    </div>
                </div>
                <img
                    src="/images/ai-chatbot-landing.png"
                    alt="hero image"
                    className={"h-full object-cover"}
                />
            </div>
        </div>
    );
};

export default HeroSection;
