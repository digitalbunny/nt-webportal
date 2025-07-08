import { type Menu } from "~/routes/dashboard/bulk-sms/layouts/menu/common";
import MenuBlock from "~/routes/dashboard/bulk-sms/layouts/menu/menu-block";

const NavMenu = ({
    icon,
    intent = "primary",
    link,
    name,
    pattern,
    group,
}: Menu) => {
    const menuLink = { icon, intent, link, name, pattern };
    if (group) {
        return (
            <MenuBlock.LinkGroup menu={{ ...menuLink, group }}>
                <MenuBlock.Link link={menuLink} disabled></MenuBlock.Link>
            </MenuBlock.LinkGroup>
        );
    }

    return <MenuBlock.Link link={menuLink}></MenuBlock.Link>;
};

export default NavMenu;
