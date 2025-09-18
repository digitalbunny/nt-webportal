import { AppMenuIcon, LogoutIcon, UserIcon } from "~/components/icons";
import { ActionDropdownMenu } from "~/components/dropdown-menus";
import Avatar from "~/components/avatar";
import Hide from "~/components/hide";
import LinkButton from "~/components/buttons/link-button";
import { NotificationIcon } from "~/components/icons";
import { useNavigate } from "react-router";
import type { UserType } from "~/api/auth/schemas";

type Props = {
    user: UserType;
};

const Navbar = ({ user }: Props) => {
    const navigate = useNavigate();

    const actionMenus = [
        {
            icon: <UserIcon className="size-4" />,
            name: "Profile",
            onClick: () => navigate("/profile"),
        },
        {
            danger: true,
            icon: <LogoutIcon className="size-4" />,
            name: "Logout",
            onClick: () => navigate("/auth/logout"),
        },
    ];

    return (
        <div className="flex items-center justify-between gap-4 px-8 py-4">
            <header>
                <p className="font-medium xl:text-lg">
                    Habari, {user.firstName} {user.lastName} &nbsp;👋🏾
                </p>
            </header>

            <div className="flex items-center gap-4">
                <Hide>
                    <LinkButton
                        href=""
                        intent={"ghost"}
                        className="pointer-events-none border-0 p-0 opacity-50"
                    >
                        <NotificationIcon className="size-5" />
                    </LinkButton>

                    <LinkButton
                        href=""
                        intent={"ghost"}
                        className="pointer-events-none border-0 p-0 opacity-50"
                    >
                        <AppMenuIcon className="size-4" />
                    </LinkButton>
                </Hide>

                <div className="h-5 w-px bg-gray-300" />

                <ActionDropdownMenu
                    menuItems={actionMenus}
                    trigger={
                        <Avatar
                            name={`${user.firstName} ${user.lastName}`}
                            url={user.profileImage}
                            size={32}
                            className="rounded-full"
                        />
                    }
                />
            </div>
        </div>
    );
};

export default Navbar;
