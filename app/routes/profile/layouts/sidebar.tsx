import { ChevronLeftIcon } from "~/components/icons";
import { cn } from "~/utils";
import LinkButton from "~/components/buttons/link-button";
import MenuBlock from "~/routes/dashboard/bulk-sms/layouts/menu/menu-block";
import NavMenu from "~/routes/dashboard/bulk-sms/layouts/menu/nav-menu";
import { userMenu } from "~/routes/profile/layouts/side-menu-list";

const Sidebar = () => {
    return (
        <aside
            className={cn(
                "h-screen border-r border-gray-200 bg-white",
                "flex flex-col justify-between overflow-y-scroll py-8 md:w-1/5 xl:w-60"
            )}
        >
            <div className="space-y-10">
                <section className="space-y-8 px-6">
                    <LinkButton
                        href="/dashboard/home"
                        intent={"ghost"}
                        className="w-full border-none text-sm text-gray-800"
                        leftIcon={<ChevronLeftIcon className="size-5" />}
                    >
                        Dashboard
                    </LinkButton>
                </section>

                <section className="space-y-8">
                    <MenuBlock>
                        <MenuBlock.Header text="Account Settings" />
                        <div className="space-y-2 px-6">
                            {userMenu.map((menu, index) => (
                                <NavMenu
                                    {...menu}
                                    key={index}
                                    intent={"secondary"}
                                />
                            ))}
                        </div>
                    </MenuBlock>
                </section>
            </div>
        </aside>
    );
};

export default Sidebar;
