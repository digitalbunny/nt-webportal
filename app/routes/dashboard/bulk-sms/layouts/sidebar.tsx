import { AiUserIcon, PencilEditIcon } from "~/components/icons";
import {
    developerMenu,
    helpMenu,
    userMenu,
} from "~/routes/dashboard/bulk-sms/layouts/side-menu-list";
import { AccessControl } from "r3-utils/access-control";
import { Link } from "react-router";
import LinkButton from "~/components/buttons/link-button";
import MenuBlock from "~/routes/dashboard/bulk-sms/layouts/menu/menu-block";
import NavMenu from "~/routes/dashboard/bulk-sms/layouts/menu/nav-menu";

const Sidebar = () => {
    return (
        <aside className="flex h-screen flex-col justify-between overflow-y-scroll py-8 md:w-1/5 xl:w-60">
            <div className="space-y-12">
                <section className="space-y-8 px-6">
                    <header className="flex items-center justify-between gap-4">
                        <img
                            src="/images/notify-logo-0.svg"
                            alt="notify-africa"
                            className="h-8 w-auto"
                        />
                    </header>

                    <LinkButton
                        href="/dashboard/bulk-sms/home/quick-send"
                        intent={"ghost"}
                        className="w-full bg-transparent py-3 hover:bg-transparent"
                        leftIcon={<PencilEditIcon className="size-4" />}
                    >
                        Quick Send
                    </LinkButton>
                </section>

                <section className="space-y-8">
                    <MenuBlock>
                        <MenuBlock.Header text="Menu" />

                        <div className="space-y-2 px-6">
                            {userMenu.map((menu, index) => (
                                <NavMenu
                                    {...menu}
                                    key={index}
                                    intent={"primary"}
                                />
                            ))}
                        </div>
                    </MenuBlock>
                    <MenuBlock>
                        <MenuBlock.Header text="Developer" />
                        <div className="space-y-2 px-6">
                            {developerMenu.map((menu, index) => (
                                <NavMenu {...menu} key={index} />
                            ))}
                        </div>
                    </MenuBlock>

                    <MenuBlock>
                        <MenuBlock.Header text="Help Center" />
                        <div className="space-y-2 pl-6">
                            {helpMenu.map((menu, index) => (
                                <NavMenu {...menu} key={index} />
                            ))}
                        </div>
                    </MenuBlock>
                </section>

                <section className="px-8">
                    <AccessControl
                        attributes={{
                            role_id: 1,
                        }}
                    >
                        <Link
                            to="/admin"
                            className="bg-secondary-400 text-primary-950 flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs"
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
