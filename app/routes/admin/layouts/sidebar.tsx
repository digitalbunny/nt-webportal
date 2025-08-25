import {
    adminMenu,
    operationMenu,
    toolsMenu,
} from "~/routes/admin/layouts/side-menu-list";
import { ArrowLeftIcon } from "~/components/icons";
import { cn } from "~/utils";
import { Link } from "react-router";
import MenuBlock from "~/routes/dashboard/bulk-sms/layouts/menu/menu-block";
import NavMenu from "~/routes/dashboard/bulk-sms/layouts/menu/nav-menu";

const Sidebar = () => {
    return (
        <aside
            className={cn(
                "h-screen border-r border-gray-200 bg-white",
                "flex flex-col justify-between overflow-y-scroll py-8 md:w-1/5 xl:w-72"
            )}
        >
            <div className="space-y-10">
                <section className="space-y-8">
                    <h1 className="px-6 font-medium">Notify HQ</h1>

                    <MenuBlock>
                        <div className="space-y-2 pl-6">
                            {adminMenu.map((menu, index) => (
                                <NavMenu
                                    {...menu}
                                    key={index}
                                    intent={"secondary"}
                                />
                            ))}
                        </div>
                    </MenuBlock>
                </section>

                <section className="space-y-8">
                    <MenuBlock>
                        <MenuBlock.Header text="Operations" />
                        <div className="space-y-2 pl-6">
                            {operationMenu.map((menu, index) => (
                                <NavMenu
                                    {...menu}
                                    key={index}
                                    intent={"secondary"}
                                />
                            ))}
                        </div>
                    </MenuBlock>

                    <MenuBlock>
                        <MenuBlock.Header text="Tools" />
                        <div className="space-y-2 pl-6">
                            {toolsMenu.map((menu, index) => (
                                <NavMenu
                                    {...menu}
                                    key={index}
                                    intent={"secondary"}
                                />
                            ))}
                        </div>
                    </MenuBlock>
                </section>
                <section className="px-8">
                    <Link
                        to="/dashboard"
                        className="bg-primary-950 flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs text-white"
                    >
                        <ArrowLeftIcon />
                        <span>Web Portal</span>
                    </Link>
                </section>
            </div>

            <div className="flex items-center justify-center gap-2">
                <img
                    src="/images/notify-message.png"
                    alt="notify-africa"
                    className="h-10 w-auto"
                />
                <div className="flex flex-col font-semibold">
                    <span>Notify</span>
                    <span>Africa</span>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
