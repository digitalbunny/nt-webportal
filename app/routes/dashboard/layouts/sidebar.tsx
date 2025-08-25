import { menu } from "~/routes/dashboard/layouts/side-menu-list";
import NavMenu from "~/routes/dashboard/layouts/menu/nav-menu";

const Sidebar = () => {
    return (
        <aside className="bg-primary-950 flex h-screen w-20 justify-center overflow-y-scroll py-8">
            <div className="flex flex-col items-center space-y-12">
                <section className="space-y-8 px-6">
                    <header className="flex items-center justify-between gap-4">
                        <img
                            src="/images/notify-message.png"
                            alt="notify-africa"
                            className="h-8 w-auto"
                        />
                    </header>
                </section>

                <section>
                    <div className="space-y-6">
                        {menu.map((menu, index) => (
                            <NavMenu {...menu} key={index} intent={"primary"} />
                        ))}
                    </div>
                </section>
            </div>
        </aside>
    );
};

export default Sidebar;
