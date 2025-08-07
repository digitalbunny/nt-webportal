import { LogoutIcon, UserIcon } from "~/components/icons";
import { NotificationIcon, StackedCoinsIcon } from "~/components/icons";
import { ActionDropdownMenu } from "~/components/dropdown-menus";
import Avatar from "~/components/avatar";
import Hide from "~/components/hide";
import LinkButton from "~/components/buttons/link-button";
//import { useGetBalance } from "~/routes/dashboard/campaigns/resources/balances";
import { useNavigate } from "react-router";
import type { UserType } from "~/api/auth/schemas";

type Props = {
    user: UserType;
};

const Navbar = ({ user }: Props) => {
    const navigate = useNavigate();
    // const { balance, isLoading } = useGetBalance();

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
        <div className="flex items-center justify-between gap-4 border-b border-gray-200 px-8 py-4">
            <header className="flex items-center gap-6">
                <p className="font-medium xl:text-lg">
                    Habari, {user.firstName} {user.lastName} &nbsp;👋🏾
                </p>

                <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">Balance:</span>
                    {/*{isLoading ? (*/}
                    {/*    <div className="h-6 w-20 animate-pulse rounded-full bg-gray-200"></div>*/}
                    {/*) : (*/}
                    {/*    <div className="bg-primary-50 inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm">*/}
                    {/*        <span className="text-primary-700 font-semibold">*/}
                    {/*            {balance?.data.balance.toLocaleString() || 0}*/}
                    {/*        </span>*/}
                    {/*        <span className="text-primary-600">SMS</span>*/}
                    {/*    </div>*/}
                    {/*)}*/}
                </div>
            </header>

            <div className="flex items-center gap-4">
                <LinkButton
                    href="/dashboard/buy-messages"
                    intent={"ghost"}
                    leftIcon={<StackedCoinsIcon className="size-4" />}
                >
                    Buy More
                </LinkButton>
                <Hide>
                    <LinkButton
                        href=""
                        intent={"ghost"}
                        className="border-0 p-1"
                    >
                        <NotificationIcon className="size-5" />
                    </LinkButton>
                </Hide>

                <div className="h-5 w-px bg-gray-300" />

                <ActionDropdownMenu
                    menuItems={actionMenus}
                    trigger={
                        <Avatar
                            name={`${user.firstName} ${user.lastName}`}
                            url={user.avatarUrl}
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
