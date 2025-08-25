import { type Menu } from "~/routes/dashboard/bulk-sms/layouts/menu/common";
import MenuBlock from "~/routes/dashboard/bulk-sms/layouts/menu/menu-block";

interface NavMenuProps extends Menu {
    className?: string;
}

const NavMenu = ({
    icon,
    intent = "primary",
    link,
    name,
    pattern,
    group,
    className,
}: NavMenuProps) => {
    const menuLink = { icon, intent, link, name, pattern };
    if (group) {
        return (
            <MenuBlock.LinkGroup menu={{ ...menuLink, group }}>
                <MenuBlock.Link
                    link={menuLink}
                    disabled
                    className={className}
                />
            </MenuBlock.LinkGroup>
        );
    }

    return <MenuBlock.Link link={menuLink} className={className} />;
};

export default NavMenu;
