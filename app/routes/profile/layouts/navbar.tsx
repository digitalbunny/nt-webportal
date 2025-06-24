import { LogoutIcon, UserIcon } from "~/components/icons";
import { NotificationIcon, StackedCoinsIcon } from "~/components/icons";
import { ActionDropdownMenu } from "~/components/dropdown-menus";
import Avatar from "~/components/avatar";
import LinkButton from "~/components/buttons/link-button";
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
            onClick: () => navigate("/dashboard/home"),
        },
        {
            danger: true,
            icon: <LogoutIcon className="size-4" />,
            name: "Logout",
            onClick: () => navigate("/auth/logout"),
        },
    ];

    return (
        <div className="flex items-center justify-between gap-4 border-b border-gray-200 px-8 py-4">
            <header className="flex w-1/4 items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                    <img
                        src="/images/notify-message.png"
                        alt="notify-africa"
                        className="h-8 w-auto"
                    />
                    <h1 className="text-xl font-semibold">Notify Africa</h1>
                </div>

                <p className="font-medium">Profile Overview</p>
            </header>

            <div className="flex items-center gap-4">
                <LinkButton
                    href="/dashboard/home/buy-messages"
                    intent={"ghost"}
                    leftIcon={<StackedCoinsIcon className="size-4" />}
                >
                    Buy more messages
                </LinkButton>

                <LinkButton href="" intent={"ghost"} className="border-0 p-1">
                    <NotificationIcon className="size-5" />
                </LinkButton>

                <div className="h-5 w-px bg-gray-300" />

                <ActionDropdownMenu
                    menuItems={actionMenus}
                    trigger={
                        <Avatar
                            name={`${user.first_name} ${user.last_name}`}
                            url={user?.avatar_url}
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
