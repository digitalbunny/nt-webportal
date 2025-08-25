import { AiUserIcon, NotifyLogoIcon, PencilEditIcon } from "~/components/icons";
import {
    developerMenu,
    helpMenu,
    userMenu,
} from "~/routes/dashboard/bulk-sms/layouts/side-menu-list";
import { Link, useLocation } from "react-router";
import { AccessControl } from "r3-utils/access-control";
import LinkButton from "~/components/buttons/link-button";
import MenuBlock from "~/routes/dashboard/bulk-sms/layouts/menu/menu-block";
import NavMenu from "~/routes/dashboard/bulk-sms/layouts/menu/nav-menu";
import { useAppContext } from "~/providers/app-provider";

const Sidebar = () => {
    const location = useLocation();
    const { authUser } = useAppContext();

    console.log("authUser", authUser?.roleId);

    const getNavMenuClassName = (menuLink: string) => {
        const isActive =
            location.pathname === menuLink ||
            location.pathname.startsWith(menuLink + "/");

        return isActive
            ? "transition-all duration-200"
            : "hover:bg-white/10 hover:translate-x-1 transition-all duration-200";
    };

    return (
        <aside className="bg-primary-950 flex h-screen flex-col justify-between overflow-y-scroll pb-8 md:w-1/5 xl:w-72">
            <div className="space-y-12">
                <section className="space-y-8 px-6 pt-6">
                    <header className="flex w-full items-start justify-between gap-4">
                        <NotifyLogoIcon className={"h-12 w-fit"} />
                    </header>
                    <LinkButton
                        href="/dashboard/home/quick-send"
                        intent={"ghost"}
                        className="w-full border-white bg-transparent py-3 text-white transition-colors duration-200 hover:border-white/20 hover:bg-white/10"
                        leftIcon={<PencilEditIcon className="size-4" />}
                    >
                        Quick Send
                    </LinkButton>
                </section>

                <section className="space-y-8">
                    <MenuBlock>
                        <MenuBlock.Header text="Menu" />

                        <div className="space-y-2 pl-6">
                            {userMenu.map((menu, index) => (
                                <NavMenu
                                    {...menu}
                                    key={index}
                                    intent={"primary"}
                                    className={getNavMenuClassName(menu.link)}
                                />
                            ))}
                        </div>
                    </MenuBlock>

                    <MenuBlock>
                        <MenuBlock.Header text="Developer" />
                        <div className="space-y-2 pl-6">
                            {developerMenu.slice(0, 1).map((menu, index) => (
                                <NavMenu
                                    {...menu}
                                    key={index}
                                    className={getNavMenuClassName(menu.link)}
                                />
                            ))}
                        </div>
                    </MenuBlock>

                    <MenuBlock>
                        <MenuBlock.Header text="Help Center" />
                        <div className="space-y-2 pl-6">
                            {helpMenu.map((menu, index) => (
                                <NavMenu
                                    {...menu}
                                    key={index}
                                    className={getNavMenuClassName(menu.link)}
                                />
                            ))}
                        </div>
                    </MenuBlock>
                </section>

                <section className="px-8">
                    <AccessControl
                        attributes={{
                            roleId: 1,
                        }}
                    >
                        <Link
                            to="/admin"
                            className="bg-secondary-400 text-primary-950 hover:bg-secondary-300 flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs transition-all duration-200 hover:scale-105 hover:shadow-lg"
                        >
                            <AiUserIcon className="size-4" />
                            <span>Notify HQ</span>
                        </Link>
                    </AccessControl>
                </section>
            </div>
        </aside>
    );
};

export default Sidebar;
