import { Link, Outlet } from "react-router";
import { CheckCircleIcon } from "~/components/icons";

const benefits: string[] = [
    "Unlimited Contacts",
    "Free Delivery Reports",
    "Secure and Private",
];

const LoginLayout = () => {
    return (
        <div className="grid h-screen grid-cols-1 overflow-hidden lg:grid-cols-2 xl:grid-cols-5">
            <section className="relative z-10 bg-white xl:col-span-2">
                <div className="flex h-screen flex-col justify-center overflow-x-scroll py-12 xl:space-y-12">
                    <img
                        src="/images/notify-logo-0.svg"
                        alt="notify-africa"
                        className="mx-auto size-32"
                    />
                    <Outlet />
                </div>
            </section>

            <section className="relative hidden bg-[#21292F] md:block xl:col-span-3 xl:h-screen">
                <figure className="bg-secondary-500 absolute top-24 -left-1/3 size-[34rem] rotate-45 rounded-full opacity-20 blur-3xl"></figure>
                <figure className="from-secondary-500 absolute -right-32 -bottom-32 size-[34rem] rounded-full bg-gradient-to-b to-[#F5841F] opacity-20 blur-3xl"></figure>

                <div className="relative z-10 flex flex-col items-center">
                    <img
                        src="/images/flying-message.svg"
                        alt="notify africa"
                        className="h-auto w-full xl:mt-20"
                    />

                    <div className="space-y-8 lg:space-y-16">
                        <div className="space-y-4 text-center text-white">
                            <h5 className="text-xl font-bold lg:text-2xl xl:text-4xl">
                                One Click, Message Delivered
                            </h5>
                            <p className="text-xs font-extralight md:text-sm">
                                Drive Growth Through the Entire Customer Journey
                            </p>
                        </div>

                        <div className="flex flex-wrap justify-center gap-4">
                            {benefits.map((el) => (
                                <div
                                    className="text-primary-900 flex items-center rounded-full bg-white px-5 py-2.5 text-xs font-semibold"
                                    key={el}
                                >
                                    <CheckCircleIcon className="text-secondary-600 mr-3 size-4" />
                                    <span>{el}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="absolute right-1/3 bottom-0 w-56 p-8">
                    <Link
                        to={"https://www.ipfsoftwares.com/"}
                        className="text-center text-xs text-white hover:underline"
                    >
                        Solution By iPF Softwares
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default LoginLayout;
